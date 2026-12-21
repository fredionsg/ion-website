import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ id = 'modal', label, className, children, onDismiss }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      id={id}
      ref={ref}
      className={className}
      aria-label={label}
      aria-labelledby={label ? undefined : 'modal-title'}
      onCancel={(e) => {
        e.preventDefault()
        onDismiss()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss()
      }}
    >
      <button
        type="button"
        className={id === 'modal' ? 'dismiss' : undefined}
        aria-label="Close"
        onClick={onDismiss}
      >
        <X className="icon" aria-hidden="true" />
      </button>
      {children}
    </dialog>
  )
}
