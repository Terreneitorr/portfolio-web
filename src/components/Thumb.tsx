export function Thumb({ src, alt, className = "thumb" }: { src: string | null; alt: string; className?: string }) {
  if (src) return <img src={src} alt={alt} className={className} loading="lazy" />;
  return <div className={`${className} thumb-vacio`} role="img" aria-label={`Sin imagen: ${alt}`} />;
}
