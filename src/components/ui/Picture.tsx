import { asset } from '../../utils/assets'

interface PictureProps {
  src?: string
  alt: string
  className?: string
}

// Falls back to a tinted placeholder until the image exists in src/assets.
export default function Picture({ src, alt, className = '' }: PictureProps) {
  const url = asset(src)
  return url ? (
    <img className={`picture ${className}`} src={url} alt={alt} loading="lazy" />
  ) : (
    <div className={`picture picture--placeholder ${className}`} role="img" aria-label={alt} />
  )
}
