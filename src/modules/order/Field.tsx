import type { ReactNode } from 'react'

interface FieldProps { id: string; label: string; error?: string; className?: string; icon?: ReactNode; children: ReactNode }

export const Field = ({ id, label, error, className = '', icon, children }: FieldProps) => (
  <div className={className}>
    <label id={`${id}-label`} htmlFor={id} className='mb-1.5 block font-semibold'>{label}</label>
    {icon ? <div className='field-with-icon'>{icon}{children}</div> : children}
    {error && <p id={`${id}-error`} className='swap-in mt-1.5 text-sm font-semibold text-danger'>{error}</p>}
  </div>
)
