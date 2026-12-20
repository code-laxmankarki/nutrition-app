import type { ImgHTMLAttributes } from 'react'

interface SmartphoneFrameProps extends ImgHTMLAttributes<HTMLImageElement> {
  alt: string
}

export function SmartphoneFrame({ alt, className = '', ...props }: SmartphoneFrameProps) {
  return (
    <div className="smartphone-frame">
      <img alt={alt} className={className} {...props} />
    </div>
  )
}
