import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Maximize,
  Pause,
  Play,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import Dialog from './Dialog'
import { events } from './content'

const choices = {
  'beyond-us': 'Beyond Us',
  'ion-training': 'ION training',
  'tuna-dialogue': 'Leadership Dialogue',
  'caregivers-circle': 'Caregivers Circle',
}

export function Events({ active, suspended }) {
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  return (
    <section id="events" className="section wash" aria-labelledby="events-title">
      <div className="wrap">
        <div className="event-heading">
          <h2 id="events-title">Events and workshops</h2>
          <div className="choices" role="group" aria-label="Choose an event">
            {Object.entries(choices).map(([id, label]) => (
              <a key={id} href={'#' + id} aria-current={active === id || undefined}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <EventCarousel
          key={active}
          item={events[active]}
          playing={playing}
          setPlaying={setPlaying}
          suspended={suspended}
        />
      </div>
    </section>
  )
}

function EventDetails({ item }) {
  return (
    <div id="event-copy" aria-live="polite">
      <div className="event-title">
        <h3>{item.title}</h3>
        <strong>
          <CalendarDays className="icon" aria-hidden="true" />
          {item.when}
        </strong>
      </div>
      <div className="event-description">
        <p>{item.text}</p>
        <div className="extra">
          {item === events['caregivers-circle'] ? (
            <>
              Ask about the next meeting on WhatsApp at{' '}
              <a href="https://wa.me/6598512582" target="_blank" rel="noopener noreferrer">
                9851 2582
              </a>
              .
              <details>
                <summary>Previous meeting</summary>
                <p>Thursday, 13 August 2026, from 8.30 to 9.30 pm SGT.</p>
              </details>
            </>
          ) : (
            item.extra
          )}
        </div>
        <a className="btn" href={item.link} target="_blank" rel="noopener noreferrer">
          {item.action} <ArrowUpRight className="icon" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

function usePlayback(slot, setPlaying) {
  const [visible, setVisible] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.5), {
      threshold: 0.5,
    })
    observer.observe(slot.current)
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const stopMotion = () => {
      if (preference.matches) setPlaying(false)
    }
    const visibility = () => setHidden(document.hidden)
    preference.addEventListener('change', stopMotion)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', stopMotion)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [slot, setPlaying])
  return { visible, hidden }
}

function EventCarousel({ item, suspended, playing, setPlaying }) {
  const slot = useRef(null)
  const artwork = useRef(null)
  const drag = useRef(null)
  const swiped = useRef(false)
  const zoomPoint = useRef(null)
  const [frame, setFrame] = useState({ position: 0 })
  const [expanded, setExpanded] = useState(null)
  const [zoomed, setZoomed] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [reading, setReading] = useState(false)
  const { visible, hidden } = usePlayback(slot, setPlaying)
  const { position, previous, direction = 0 } = frame
  const size = item.slides.length
  const poster = size === 1
  const caption = item.captions[position]
  const count = position + 1 + ' / ' + size
  const running =
    !poster && playing && !hidden && !suspended && !hovering && !reading && (!!expanded || visible)
  const zoomLabel = zoomed ? 'Zoom out' : 'Zoom in'

  function change(index, manual = true) {
    if (manual) setPlaying(false)
    const next = (index + size) % size
    if (position === next) return
    setZoomed(false)
    setFrame(
      matchMedia('(prefers-reduced-motion: reduce)').matches
        ? { position: next }
        : { position: next, previous: position, direction: Math.sign(index - position) },
    )
  }

  function enlarge(event) {
    setPlaying(false)
    setHovering(false)
    setReading(false)
    setFrame({ position })
    setExpanded({ height: slot.current.offsetHeight, opener: event.currentTarget.id })
  }

  const returnFocus = useRef(null)
  function closeViewer() {
    returnFocus.current = expanded.opener
    setFrame({ position })
    setPlaying(false)
    setZoomed(false)
    setHovering(false)
    setReading(false)
    setExpanded(null)
  }
  useLayoutEffect(() => {
    if (!expanded && returnFocus.current) {
      slot.current.querySelector('#' + returnFocus.current)?.focus({ preventScroll: true })
      returnFocus.current = null
    }
  }, [expanded])
  useEffect(() => {
    if (!expanded) return
    const reset = () => {
      setExpanded(null)
      setZoomed(false)
      setReading(false)
      setHovering(false)
    }
    window.addEventListener('hashchange', reset)
    return () => window.removeEventListener('hashchange', reset)
  }, [expanded])

  function toggleZoom(event) {
    const rect = artwork.current.getBoundingClientRect()
    zoomPoint.current = event?.detail
      ? [(event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height]
      : [0.5, 0.5]
    setPlaying(false)
    setFrame({ position })
    setZoomed(!zoomed)
  }
  useLayoutEffect(() => {
    if (!zoomed) return
    const el = artwork.current
    const [x, y] = zoomPoint.current
    el.scrollTo(el.scrollWidth * x - el.clientWidth / 2, el.scrollHeight * y - el.clientHeight / 2)
  }, [zoomed])

  function keys(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const pan = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, -90], ArrowDown: [0, 90] }
    if (zoomed && e.target === artwork.current && Object.hasOwn(pan, e.key)) {
      e.preventDefault()
      artwork.current.scrollBy(...pan[e.key])
      return
    }
    const destinations = { ArrowLeft: position - 1, ArrowRight: position + 1, Home: 0, End: size - 1 }
    if (poster || !Object.hasOwn(destinations, e.key)) return
    e.preventDefault()
    const index = destinations[e.key]
    change(index)
    const thumbs = e.target.closest('#dots')
    thumbs?.children[(index + size) % size].focus({ preventScroll: true })
  }

  // Native vertical scrolling and pinch zoom remain available on touch screens.
  function pointerDown(e) {
    drag.current = null
    swiped.current = false
    if (!e.isPrimary || e.button !== 0 || (zoomed ? e.pointerType !== 'mouse' : poster)) return
    const el = artwork.current
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop }
    el.setPointerCapture(e.pointerId)
  }
  function pointerMove(e) {
    const start = drag.current
    if (zoomed && start?.id === e.pointerId) {
      artwork.current.scrollTo(start.left + start.x - e.clientX, start.top + start.y - e.clientY)
    }
  }
  function pointerUp(e) {
    const start = drag.current
    if (start?.id !== e.pointerId) return
    drag.current = null
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (zoomed) {
      swiped.current = Math.hypot(dx, dy) > 5
    } else if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      swiped.current = true
      change(position - Math.sign(dx))
    }
  }

  const deck = (
    <div
      className={poster ? 'deck poster' : 'deck'}
      role="region"
      aria-roledescription={poster ? undefined : 'carousel'}
      aria-label={item.title}
      onFocus={(e) => setReading(e.target.id !== 'play')}
      onBlur={() => setReading(false)}
    >
      <div className="sheets">
        <button
          id="enlarge"
          ref={artwork}
          className={zoomed ? 'zoomed' : ''}
          aria-haspopup={expanded ? undefined : 'dialog'}
          aria-label={(expanded ? zoomLabel : 'Enlarge') + ', ' + item.title + ', ' + caption}
          onPointerEnter={(e) => setHovering(e.pointerType === 'mouse')}
          onPointerLeave={() => setHovering(false)}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={pointerUp}
          onPointerCancel={() => {
            drag.current = null
          }}
          onClick={(e) => {
            if (!swiped.current || !e.detail) {
              if (expanded) toggleZoom(e)
              else enlarge(e)
            }
            swiped.current = false
          }}
        >
          {previous !== undefined && !zoomed && (
            <img
              key={'old' + previous}
              src={'/Assets/' + item.slides[previous]}
              className="outgoing"
              alt=""
              style={{ '--shift': -direction * 100 + '%' }}
            />
          )}
          <img
            key={position}
            id="slide"
            loading={expanded ? 'eager' : 'lazy'}
            draggable="false"
            alt={item.title + ', ' + caption}
            src={'/Assets/' + item.slides[position]}
            className={direction && !zoomed ? 'incoming' : ''}
            onAnimationEnd={() => setFrame({ position })}
            style={{ '--shift': direction * 100 + '%' }}
          />
        </button>
      </div>
      {/* The active segment is the autoplay clock. CSS pause preserves elapsed time. */}
      {!poster && (
        <div className="rail" aria-hidden="true">
          {item.slides.map((src, i) => (
            <span key={src} className={i === position ? 'current' : ''}>
              <i
                style={{ animationPlayState: running ? 'running' : 'paused' }}
                onAnimationEnd={i === position ? () => change(position + 1, false) : undefined}
              />
            </span>
          ))}
        </div>
      )}
      <div className="deck-toolbar">
        {!expanded ? (
          <button id="expand" onClick={enlarge} aria-haspopup="dialog">
            <Maximize className="icon" aria-hidden="true" /> Enlarge
          </button>
        ) : (
          <>
            <span id="viewer-count">{count}</span>
            <button id="zoom" aria-label={zoomLabel} title={zoomLabel} onClick={() => toggleZoom()}>
              {zoomed ? <ZoomOut className="icon" /> : <ZoomIn className="icon" />}
            </button>
          </>
        )}
        {!poster && (
          <div id="controls">
            <button aria-label="Previous slide" id="prev" onClick={() => change(position - 1)}>
              <ArrowLeft className="icon" />
            </button>
            <button
              id="play"
              data-playing={playing}
              title={playing ? 'Pause slideshow' : 'Play slideshow'}
              onClick={() => {
                setZoomed(false)
                setPlaying(!playing)
              }}
            >
              {playing ? (
                <Pause className="icon" fill="currentColor" />
              ) : (
                <Play className="icon" fill="currentColor" />
              )}
              <span className="sr">{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button aria-label="Next slide" id="next" onClick={() => change(position + 1)}>
              <ArrowRight className="icon" />
            </button>
          </div>
        )}
      </div>
      <span className="sr" id="slide-status" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
        Slide {position + 1} of {size}. {caption}
      </span>
    </div>
  )

  return (
    <div className="event-layout" onKeyDown={keys}>
      <EventDetails item={item} />
      {!poster && (
        <div className="slide-index">
          <div className="slide-label">
            <span id="caption">{caption}</span>
            <span id="count">{count}</span>
          </div>
          <div id="dots" role="group" aria-label="Jump to slide">
            {item.slides.map((src, i) => (
              <button
                key={src}
                title={item.captions[i]}
                aria-label={'Slide ' + (i + 1) + ', ' + item.captions[i]}
                aria-pressed={i === position}
                onClick={() => change(i)}
              >
                <img src={'/Assets/' + src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="deck-slot" ref={slot} style={{ minHeight: expanded?.height }}>
        {expanded ? (
          <Dialog
            id="viewer"
            className="photo"
            label={'Enlarged slides for ' + item.title}
            onDismiss={closeViewer}
          >
            {deck}
          </Dialog>
        ) : (
          deck
        )}
      </div>
    </div>
  )
}
