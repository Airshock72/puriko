import type { SizeId } from 'src/data/menu'

export const SizeIcon = ({ size }: { size: SizeId }) => {
  const count = Number(size)
  const isSquare = count > 8
  const side = count * 20 / 33
  return (
    <svg viewBox='-12 -12 24 24' aria-hidden className='size-8 fill-none stroke-current' strokeWidth='1.4'>
      {isSquare
        ? <rect x={-side / 2} y={-side / 2} width={side} height={side} rx='2' />
        : (
          <>
            <circle r='10' />
            {Array.from({ length: count / 2 }, (_, index) => <path key={index} d='M0-10V10' transform={`rotate(${index * 360 / count})`} />)}
          </>
        )}
    </svg>
  )
}
