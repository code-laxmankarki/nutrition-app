import { Apple, Play } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export function AppDownloadButtons() {
  return (
    <div className="app-store-badges" aria-label="Download the mobile application">
      <a className="button button--primary" href={siteConfig.googlePlayUrl === '#' ? '#download' : siteConfig.googlePlayUrl}>
        <Play size={18} fill="currentColor" aria-hidden="true" />
        Google Play
      </a>
      <a className="button button--secondary" href={siteConfig.appStoreUrl === '#' ? '#download' : siteConfig.appStoreUrl}>
        <Apple size={19} fill="currentColor" aria-hidden="true" />
        App Store
      </a>
    </div>
  )
}
