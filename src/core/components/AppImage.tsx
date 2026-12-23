import { asset } from 'src/core/helpers/format'
import type { PhotoName } from 'src/data/menu'

interface AppImageProps { name: PhotoName; alt: string; sizes: string; className?: string }

export const AppImage = ({ name, alt, sizes, className }: AppImageProps) => (
  <img
    src={asset(`images/${name}-960.avif`)}
    srcSet={[480, 960, 1600].map(width => `${asset(`images/${name}-${width}.avif`)} ${width}w`).join(', ')}
    sizes={sizes}
    width={960}
    height={540}
    loading='lazy'
    decoding='async'
    alt={alt}
    className={className}
  />
)
