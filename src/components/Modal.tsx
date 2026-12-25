import { useEffect, useRef, type ReactNode } from 'react'

interface ModalProps {
  className: string
  label?: string
  labelledBy?: string
  onClose: () => void
  children: ReactNode
}

/** Bọc <dialog> gốc của trình duyệt: có sẵn bẫy focus, phím Esc và trả focus về chỗ cũ. */
export function Modal({ className, label, labelledBy, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-label={label}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // Bấm trúng chính thẻ dialog nghĩa là bấm ra vùng nền tối.
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="modal-panel">{children}</div>
    </dialog>
  )
}
