import type { ReactNode } from 'react'

interface FieldProps { id: string; label: string; error?: string; className?: string; children: ReactNode }

export const Field = ({ id, label, error, className = '', children }: FieldProps) => (
  <div className={className}>
    <label htmlFor={id} className='mb-1.5 block font-semibold'>{label}</label>
    {children}
    {error && <p id={`${id}-error`} className='mt-1.5 text-sm font-semibold text-danger'>{error}</p>}
  </div>
)
