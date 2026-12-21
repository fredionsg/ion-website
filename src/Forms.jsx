import { useEffect, useRef, useState } from 'react'
import Dialog from './Dialog'
import { forms } from './content'
import { submitToION } from './submissions'

function RequestForm({ type, action, children, success }) {
  const [state, setState] = useState('idle')
  const result = useRef(null)
  useEffect(() => {
    if (state === 'sent') result.current.firstElementChild.focus()
  }, [state])
  async function submit(e) {
    e.preventDefault()
    if (state === 'sending') return
    const data = new FormData(e.currentTarget)
    const group = forms[type]?.group
    if (group && !data.has(group)) {
      setState('missing')
      e.currentTarget.querySelector('input[type=checkbox]').focus()
      return
    }
    setState('sending')
    try {
      await submitToION(type, data)
      setState('sent')
    } catch {
      setState('error')
    }
  }
  if (state === 'sent') return <div ref={result}>{success}</div>
  return (
    <form
      id={type}
      onSubmit={submit}
      onChange={() => {
        if (state === 'missing' || state === 'error') setState('idle')
      }}
    >
      {children}
      {state === 'missing' && <p role="alert">Select at least one area.</p>}
      <button className="btn" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : action}
      </button>
      {state === 'error' && (
        <p role="alert">
          Unable to send. Please retry or email{' '}
          <a href="mailto:comms@ioneurodiversity.sg">comms@ioneurodiversity.sg</a>.
        </p>
      )}
    </form>
  )
}

export function Enquiry({ type, onDismiss }) {
  const data = forms[type]
  return (
    <Dialog onDismiss={onDismiss}>
      <div id="modal-body">
        <h2 id="modal-title">{data.title}</h2>
        <RequestForm
          type={type}
          action={data.action}
          success={
            <p tabIndex={-1} role="status">
              Thank you. We’ll be in touch soon.
            </p>
          }
        >
          {data.fields.map(([name, label, optional]) => (
            <label key={name}>
              {label}
              {optional && ' (optional)'}
              <input name={name} type={name === 'email' ? 'email' : 'text'} required={!optional} />
            </label>
          ))}
          <label>
            {data.question}
            <textarea name={data.message} required rows={3} />
          </label>
          <fieldset>
            <legend>{data.legend} (choose at least one)</legend>
            {data.options.map((option) => (
              <label key={option}>
                <input type="checkbox" name={data.group} value={option} />
                {option}
              </label>
            ))}
          </fieldset>
        </RequestForm>
      </div>
    </Dialog>
  )
}

export function Whitepaper() {
  return (
    <section id="whitepaper" className="wrap section book">
      <div className="cover">
        <img
          loading="lazy"
          src="/Assets/whitepaper cover.png"
          alt="Rethinking Urban Spaces, Designing Cities for Every Mind"
        />
      </div>
      <div>
        <h2>Neurodesign Roundtable</h2>
        <p>
          The 2025 whitepaper brings together ideas for designing cities around different sensory and
          cognitive needs.
        </p>
        <blockquote>
          “By addressing the sensory and cognitive needs of those most at risk of exclusion, we create
          environments that focus on resilience.”<cite>Kay Sargent, Senior Principal at HOK</cite>
        </blockquote>
        <RequestForm
          type="paper"
          action="Request the whitepaper"
          success={
            <a
              className="btn"
              id="download"
              href="/Assets/Neurodesign-DesigningCitiesforEveryMind-W5awEs7u66J8nZPizjd9Sg.pdf"
              download
            >
              Download whitepaper (PDF) ↓
            </a>
          }
        >
          <div className="pair">
            <label>
              Full name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <input hidden name="company" tabIndex={-1} autoComplete="off" />
        </RequestForm>
      </div>
    </section>
  )
}
