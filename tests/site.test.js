import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

// Exercise the built site in installed Chrome. Fulfil every request locally,
// including form submissions, so a test can never contact the live services.
const origin = 'https://ion.test'
let browser
before(async () => {
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
})
after(async () => browser?.close())

async function openPage(t, hash = '', width = 1280) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
    hasTouch: true,
  })
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.setDefaultTimeout(5000)
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== origin || route.request().method() !== 'GET') return route.abort()
    const file = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname)
    return route.fulfill({ path: join(process.cwd(), 'dist', file) })
  })
  await page.goto(origin + '/' + hash)
  await page.waitForSelector('h1')
  return page
}

test('event links open the right deck and all slide assets load', async (t) => {
  const page = await openPage(t, '#ion-training')
  assert.equal(await page.innerText('#count'), '1 / 6')
  for (const [id, size] of [
    ['beyond-us', 5],
    ['ion-training', 6],
    ['tuna-dialogue', 5],
  ]) {
    await page.click('#events a[href="#' + id + '"]')
    const thumbs = page.locator('#dots button')
    assert.equal(await thumbs.count(), size)
    for (let i = 0; i < size; i++) {
      await thumbs.nth(i).click()
      await page.locator('#slide').evaluate((image) => image.decode())
      assert.equal(await page.innerText('#count'), i + 1 + ' / ' + size)
    }
    await page.click('#next')
    assert.equal(await page.innerText('#count'), '1 / ' + size)
    await page.keyboard.press('ArrowLeft')
    assert.equal(await page.innerText('#count'), size + ' / ' + size)
  }
  await page.click('#events a[href="#caregivers-circle"]')
  assert.equal(await page.isVisible('#controls'), false)
  assert.match(await page.getAttribute('#event-copy a.btn', 'href'), /^https:\/\/wa\.me\//)
})

test('mobile slide viewer supports touch, zoom, focus return and reduced motion', async (t) => {
  const page = await openPage(t, '#events', 390)
  assert.equal(await page.getAttribute('#play', 'data-playing'), 'false')
  await page.click('#expand')
  const box = await page.locator('#viewer #enlarge').boundingBox()
  const touch = await page.context().newCDPSession(page)
  for (const [type, portion] of [
    ['touchStart', 0.8],
    ['touchMove', 0.5],
    ['touchMove', 0.2],
    ['touchEnd', null],
  ]) {
    const touchPoints = portion ? [{ x: box.x + box.width * portion, y: box.y + box.height / 2 }] : []
    await touch.send('Input.dispatchTouchEvent', { type, touchPoints })
  }
  assert.equal(await page.innerText('#viewer-count'), '2 / 5')
  await page.click('#zoom')
  assert(await page.locator('#enlarge').evaluate((el) => el.scrollWidth > el.clientWidth * 2))
  await page.keyboard.press('Escape')
  await page.waitForSelector('#viewer', { state: 'detached' })
  assert.equal(await page.innerText('#count'), '2 / 5')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'expand')
  assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth))
})

test('requesting the whitepaper unlocks the local PDF', async (t) => {
  const page = await openPage(t, '#whitepaper')
  await page.route('https://script.google.com/**', (r) => r.fulfill({ body: 'ok' }))
  await page.fill('#paper [name=name]', 'Test')
  await page.fill('#paper [name=email]', 'test@example.org')
  assert.equal(await page.isVisible('#download'), false)
  await page.click('#paper button')
  const path = await page.locator('#download').getAttribute('href')
  assert.equal(
    await page.evaluate(async (url) => {
      const response = await fetch(url)
      const blob = await response.blob()
      return blob.slice(0, 4).text()
    }, path),
    '%PDF',
  )
})

for (const [type, group] of [
  ['participate', 'areas'],
  ['corporate', 'interests'],
]) {
  test(type + ' validates selections and can retry a failed submission', async (t) => {
    const page = await openPage(t, '#' + type)
    const submissions = []
    await page.route('https://formsubmit.co/**', (route) => {
      submissions.push(route.request().postDataJSON())
      return route.fulfill({
        status: submissions.length === 1 ? 500 : 200,
        headers: { 'Access-Control-Allow-Origin': '*' },
        json: { success: submissions.length > 1 },
      })
    })
    for (const field of await page.locator('dialog input[required],dialog textarea').all()) {
      await field.fill((await field.getAttribute('type')) === 'email' ? 'test@example.org' : 'Test')
    }
    await page.click('dialog .btn')
    assert.match(await page.innerText('dialog [role=alert]'), /Select at least/)
    assert.equal(submissions.length, 0)
    const boxes = page.locator('dialog input[type=checkbox]')
    await boxes.nth(0).check()
    await boxes.nth(1).check()
    await page.click('dialog .btn')
    await page.getByText('Unable to send.', { exact: false }).waitFor()
    await page.click('dialog .btn')
    await page.waitForSelector('dialog [role=status]')
    assert.equal(submissions.length, 2)
    assert.equal(submissions[1][group].split(', ').length, 2)
  })
}

test('autoplay advances on progress completion and stays paused across events', async (t) => {
  const page = await openPage(t, '#events')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.click('#play')
  const segment = page.locator('.rail .current i')
  await page.waitForFunction(
    () => document.querySelector('.rail .current i').getAnimations()[0]?.playState === 'running',
  )
  await segment.evaluate((el) => el.getAnimations()[0].finish())
  await page.getByText('2 / 5', { exact: true }).first().waitFor()
  await page.click('#play')
  await page.click('#events a[href="#ion-training"]')
  assert.equal(await page.getAttribute('#play', 'data-playing'), 'false')
  assert.equal(await segment.evaluate((el) => el.getAnimations()[0].playState), 'paused')
})

test('mobile menu reaches programmes and history reopens the selected panel', async (t) => {
  const page = await openPage(t, '', 390)
  await page.click('.menu')
  await page.click('nav summary:text("Our work")')
  await page.click('nav a[href="#education"]')
  assert(await page.isVisible('#education'))
  assert(!(await page.isVisible('nav')))
  await page.click('#education a')
  assert.equal(await page.innerText('#count'), '1 / 6')
  await page.goBack()
  await page.waitForSelector('#education')
  await page.click('footer a[href="#advisors"]')
  assert.equal(await page.locator('#people a').count(), 8)
  await page.click('#team a[href="#team"]')
  assert.equal(await page.locator('#people a').count(), 9)
})
