import { Apple, Building2, Globe, Share2, Mail, MapPin, Play } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { navigationItems } from '../../data/navigation'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a className="brand brand--footer" href="#home">
            <span className="brand__mark" aria-hidden="true">D</span>
            <span>{siteConfig.appName}</span>
          </a>
          <p>{siteConfig.description}</p>
          <div className="footer__social">
            <a href={siteConfig.social.instagram} aria-label="Instagram"><Share2 size={18} /></a>
            <a href={siteConfig.social.linkedin} aria-label="LinkedIn"><Globe size={18} /></a>
          </div>
        </div>

        <div>
          <h3>Navigation</h3>
          <ul>{navigationItems.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
        </div>

        <div>
          <h3>Product</h3>
          <ul>
            <li><a href="#features">Meal Planning</a></li>
            <li><a href="#features">Nutrition Tracking</a></li>
            <li><a href="#app-preview">App Preview</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li><Building2 size={16} /> <span>{siteConfig.companyName}</span></li>
            <li><Mail size={16} /> <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></li>
            <li><MapPin size={16} /> <span>{siteConfig.registeredAddress}</span></li>
          </ul>
          <div className="footer__store-links">
            <a href={siteConfig.googlePlayUrl === '#' ? '#download' : siteConfig.googlePlayUrl} aria-label="Google Play"><Play size={16} /> Google Play</a>
            <a href={siteConfig.appStoreUrl === '#' ? '#download' : siteConfig.appStoreUrl} aria-label="App Store"><Apple size={17} /> App Store</a>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>©️ {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved. {siteConfig.appName} is a product of {siteConfig.companyName}.</span>
        <div><a href={siteConfig.privacyUrl}>Privacy Policy</a><a href={siteConfig.termsUrl}>Terms &amp; Conditions</a></div>
      </div>
    </footer>
  )
}
