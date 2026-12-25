import type { ReactNode } from 'react'
import { Icon } from './Icon.tsx'
import { Modal } from './Modal.tsx'

interface NavDrawerProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function NavDrawer({ open, onClose, children }: NavDrawerProps) {
  if (!open) return null
  return (
    <Modal className="nav-drawer" label="Mục lục" onClose={onClose}>
      <div className="drawer-head">
        <strong>Mục lục</strong>
        <button type="button" className="icon-button" onClick={onClose} aria-label="Đóng mục lục">
          <Icon name="close" />
        </button>
      </div>
      {children}
    </Modal>
  )
}
