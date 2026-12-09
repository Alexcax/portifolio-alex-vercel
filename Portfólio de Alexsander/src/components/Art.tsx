import { useState } from 'react'
import { assetPathPrefix } from '../data'
export function Art({ file, className, alt = '', fallback }: { file: string; className?: string; alt?: string; fallback?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className={`asset-fallback ${className ?? ''}`} aria-hidden={!alt}>{fallback ?? (alt ? 'Imagem indisponível' : '◇')}</span>
    : <img className={className} src={`${assetPathPrefix}/${file}`} alt={alt} onError={() => setFailed(true)} />
}

