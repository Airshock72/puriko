import type { ReactNode } from 'react'

/** Opens and closes its content by height. Closed content stays in the page but cannot be reached. */
export const Fold = ({ isOpen, className = '', children }: { isOpen: boolean; className?: string; children: ReactNode }) => (
  <div data-open={isOpen} inert={!isOpen} className={`fold ${className}`}><div>{children}</div></div>
)
