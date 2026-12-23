import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

export interface PickerOption { value: string; label: string; detail?: string; picture?: ReactNode }
export interface PickerGroup { id: string; label?: string; options: ReadonlyArray<PickerOption> }

interface PickerProps {
  id: string
  labelId: string
  placeholder: string
  groups: ReadonlyArray<PickerGroup>
  value: string
  onChange: (value: string) => void
  /** Sends the value with the form. */
  name?: string
  icon?: ReactNode
  /** More than one shows the options as a grid. */
  columns?: number
  invalid?: boolean
  errorId?: string
}

/** A select with its own look. Focus stays on the button, as the ARIA "select-only combobox" pattern asks. */
export const Picker = ({ id, labelId, placeholder, groups, value, onChange, name, icon, columns = 1, invalid, errorId }: PickerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [wasOpened, setWasOpened] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const options = groups.flatMap(group => group.options)
  const selected = options.find(option => option.value === value)

  useEffect(() => {
    if (!isOpen) return
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) list.current?.scrollIntoView({ block: 'nearest' })
  }, [isOpen])

  // Scrolls only the list: scrollIntoView would move the page as well
  useEffect(() => {
    const box = list.current
    const option = isOpen ? box?.querySelector<HTMLElement>('[data-active="true"]') : null
    if (!box || !option) return
    const outer = box.getBoundingClientRect()
    const inner = option.getBoundingClientRect()
    if (inner.top < outer.top + 40) box.scrollTop -= outer.top + 40 - inner.top
    else if (inner.bottom > outer.bottom - 8) box.scrollTop += inner.bottom - outer.bottom + 8
  }, [isOpen, active])

  const open = () => {
    setActive(Math.max(0, options.findIndex(option => option.value === value)))
    setWasOpened(true)
    setIsOpen(true)
  }

  const choose = (option: PickerOption | undefined) => {
    if (option) onChange(option.value)
    setIsOpen(false)
  }

  const findTyped = (key: string, time: number) => {
    typed.current = { text: time - typed.current.at < 700 ? typed.current.text + key : key, at: time }
    return options.findIndex(option => option.label.toLowerCase().startsWith(typed.current.text.toLowerCase()))
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (!isOpen) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault()
        open()
      }
      return
    }
    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowDown: active + columns, ArrowUp: active - columns, Home: 0, End: last,
      ...(columns > 1 && { ArrowRight: active + 1, ArrowLeft: active - 1 })
    }
    if (event.key === 'Tab') setIsOpen(false)
    else if (event.key === 'Escape') setIsOpen(false)
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      choose(options[active])
    } else if (event.key in moves) {
      event.preventDefault()
      setActive(Math.min(last, Math.max(0, moves[event.key])))
    } else if (event.key.length === 1) {
      const match = findTyped(event.key, event.timeStamp)
      if (match >= 0) setActive(match)
    }
  }

  return (
    <div ref={root} className='relative'>
      <button
        id={id}
        type='button'
        role='combobox'
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-labelledby={`${labelId} ${id}-value`}
        aria-activedescendant={isOpen && options.length > 0 ? `${id}-${active}` : undefined}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={errorId}
        onClick={() => isOpen ? setIsOpen(false) : open()}
        onKeyDown={onKeyDown}
        className='field flex items-center gap-3 text-left'
      >
        {icon}
        <span id={`${id}-value`} className={`min-w-0 flex-1 truncate ${selected ? 'font-semibold' : 'text-soft'}`}><span key={value} className='swap-in'>{selected?.label ?? placeholder}</span></span>
        <svg viewBox='0 0 24 24' aria-hidden className='picker-arrow'><path d='M6 9l6 6 6-6' /></svg>
      </button>
      {name && <input type='hidden' name={name} value={selected?.value ?? ''} />}
      <div ref={list} id={`${id}-list`} role='listbox' aria-labelledby={labelId} hidden={!isOpen} className='picker-list'>
        {wasOpened && groups.map(group => (
          <div key={group.id} role={group.label ? 'group' : 'presentation'} aria-label={group.label}>
            {group.label && <p aria-hidden className='picker-group'>{group.label}</p>}
            <div role='presentation' className='grid gap-1' style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
              {group.options.map(option => {
                const index = options.indexOf(option)
                return (
                  // The keyboard is handled on the button, which keeps the focus
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
                  <div
                    key={option.value}
                    id={`${id}-${index}`}
                    role='option'
                    aria-selected={option.value === value}
                    data-active={index === active}
                    onPointerMove={() => setActive(index)}
                    onPointerDown={event => event.preventDefault()}
                    onClick={() => choose(option)}
                    className={`picker-option ${columns > 1 ? 'justify-center tabular-nums' : ''}`}
                  >
                    {option.picture}
                    <span className={columns > 1 ? '' : 'min-w-0 flex-1'}>{option.label}</span>
                    {option.detail && <span className='font-extrabold whitespace-nowrap tabular-nums'>{option.detail}</span>}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
