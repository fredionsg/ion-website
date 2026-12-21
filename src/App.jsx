import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Symbols, Hero, Programmes, About, Contact, Footer } from './Sections'
import { People, Community } from './People'
import { Events } from './Events'
import { Whitepaper, Enquiry } from './Forms'
import { events, forms } from './content'

function Header() {
  const [expanded, setExpanded] = useState(false)
  const nav = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const menu = nav.current
    function close() {
      setExpanded(false)
      menu.querySelectorAll('details').forEach((item) => {
        item.open = false
      })
    }
    function checkOutside(event) {
      if (toggle.current.contains(event.target)) return
      if (!menu.contains(event.target) || (event.type === 'click' && event.target.closest('a'))) close()
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      if (menu.classList.contains('visible')) toggle.current.focus()
      else menu.querySelector('details[open] summary')?.focus()
      close()
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('click', checkOutside)
    document.addEventListener('focusin', checkOutside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('click', checkOutside)
      document.removeEventListener('focusin', checkOutside)
    }
  }, [])

  useLayoutEffect(() => {
    if (expanded) nav.current.querySelector('summary').focus()
  }, [expanded])

  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#home">
          <img src="/Assets/LogoWide-01.png" alt="ION" />
          <span>
            <span className="long">
              Institute of Neurodiversity
              <br />
            </span>
            <span className="short">ION </span>
            <b>Singapore</b>
          </span>
        </a>
        <nav ref={nav} className={expanded ? 'visible' : ''} aria-label="Main" id="nav">
          <details name="navigation">
            <summary>
              About us{' '}
              <svg className="icon">
                <use href="#down" />
              </svg>
            </summary>
            <div>
              <a href="#about">Our mission</a>
              <a href="#services">Who we support</a>
              <a href="#team">Our people</a>
              <a href="#impact">Our impact</a>
              <a target="_blank" rel="noopener noreferrer" href="https://ioneurodiversity.org/">
                Visit ION HQ ↗
              </a>
            </div>
          </details>
          <details name="navigation">
            <summary>
              Our work{' '}
              <svg className="icon">
                <use href="#down" />
              </svg>
            </summary>
            <div>
              <a href="#education">Education</a>
              <a href="#mentorship">Mentorship</a>
              <a href="#community">Community</a>
              <a href="#policy">Policy</a>
            </div>
          </details>
          <a href="#events">Events</a>
          <a href="#whitepaper">Resources</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn" href="#contact">
          Get involved{' '}
          <svg className="icon diagonal">
            <use href="#arrow" />
          </svg>
        </a>
        <button
          className="menu"
          aria-label="Menu"
          ref={toggle}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          aria-controls="nav"
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M2 5h20M2 12h20M2 19h20" />
          </svg>
        </button>
      </div>
    </header>
  )
}

// Preserve the original section URLs even when the destination is inside
// a programme, event or people panel. In-page selectors shouldn't move focus.
function destination(key, scroll = true) {
  const page = { scroll, section: key }
  if (Object.hasOwn(events, key)) return { ...page, section: 'events', event: key }
  if (Object.hasOwn(forms, key)) return { ...page, section: null, form: key }
  if (key === 'advisors' || key === 'team') return { ...page, section: 'team', people: key }
  if (['education', 'mentorship', 'community', 'policy'].includes(key)) {
    return { ...page, section: matchMedia('(max-width:920px)').matches ? key : 'pillars', programme: key }
  }
  return page
}

export default function App() {
  const [page, setPage] = useState(() => ({
    event: 'beyond-us',
    people: 'team',
    ...destination(location.hash.slice(1)),
  }))
  const [photo, setPhoto] = useState(null)

  function navigate(key, scroll) {
    setPhoto(null)
    setPage((previous) => ({ ...previous, form: null, ...destination(key, scroll) }))
  }
  useEffect(() => {
    const followHistory = () => navigate(location.hash.slice(1) || 'home', true)
    window.addEventListener('hashchange', followHistory)
    return () => window.removeEventListener('hashchange', followHistory)
  }, [])

  useLayoutEffect(() => {
    if (!page.scroll || !page.section) return
    const target = document.getElementById(page.section)
    if (!target) return
    if (target !== document.body) {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
    target.scrollIntoView({ block: 'start' })
  }, [page])

  function followLink(e) {
    const link = e.target.closest('a[href^="#"]')
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return
    e.preventDefault()
    if (link.hash !== location.hash) history.pushState(null, '', link.hash)
    navigate(link.hash.slice(1), !link.closest('.choices'))
  }
  function closeForm() {
    history.replaceState(null, '', location.pathname + location.search)
    setPage((previous) => ({ ...previous, form: null, scroll: false }))
  }

  return (
    <div onClick={followLink}>
      <Symbols />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Programmes active={page.programme} />
        <About />
        <Events active={page.event} suspended={!!(page.form || photo)} />
        <Whitepaper />
        <People active={page.people} />
        <Community photo={photo} onPhoto={setPhoto} />
        <Contact />
      </main>
      <Footer />
      {page.form && <Enquiry key={page.form} type={page.form} onDismiss={closeForm} />}
    </div>
  )
}
