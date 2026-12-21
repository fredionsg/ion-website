export async function submitToION(id, data) {
  if (id === 'paper') {
    if (!data.get('company')) {
      await fetch(
        'https://script.google.com/macros/s/AKfycbwoichNFEdDVmpzpFaKKsd2CevBtBM23SMJI2LOUwd_e8O97qP191Zu9ePOoszYpOkqzg/exec',
        {
          method: 'POST',
          mode: 'no-cors',
          body: data,
        },
      )
    }
    return
  }
  const volunteer = id === 'participate'
  const group = volunteer ? 'areas' : 'interests'
  const payload = { ...Object.fromEntries(data), [group]: data.getAll(group).join(', ') }
  if (volunteer && !payload.organisation) payload.organisation = 'N/A'
  const key = volunteer ? import.meta.env.VITE_SHEETS_KEY : import.meta.env.VITE_CORP_SHEETS_KEY
  if (import.meta.env.VITE_SHEETS_URL && key) {
    fetch(import.meta.env.VITE_SHEETS_URL, {
      method: 'POST',
      body: JSON.stringify({ ...payload, _key: key }),
    }).catch(() => {})
  }
  const result = await fetch('https://formsubmit.co/ajax/comms@ioneurodiversity.sg', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...payload,
      _template: 'table',
      _subject: volunteer
        ? 'New Volunteer Application — ION Website'
        : 'New Corporate Membership Inquiry — ION Website',
    }),
  })
  if (!result.ok) throw new Error('Submission failed')
}
