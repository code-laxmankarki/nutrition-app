import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { navigationItems } from '../../data/navigation'
import { siteConfig } from '../../config/siteConfig'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveSection(`#${visible.target.id}`)
      },
      { rootMargin: '-25% 0px -55%', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a className="brand" href="#home" aria-label={`${siteConfig.appName} home`} onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">N</span>
          <span>{siteConfig.appName}</span>
        </a>

        <nav className="navbar__desktop" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              className={activeSection === item.href ? 'navbar__link navbar__link--active' : 'navbar__link'}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="button button--primary navbar__cta" href={siteConfig.googlePlayUrl === '#' ? '#download' : siteConfig.googlePlayUrl}>
          Download App
        </a>

        <button
          className="navbar__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <motion.nav
          id="mobile-navigation"
          className="navbar__mobile"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
        >
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="button button--primary" href={siteConfig.googlePlayUrl === '#' ? '#download' : siteConfig.googlePlayUrl} onClick={closeMenu}>
            Download App
          </a>
        </motion.nav>
      )}
    </header>
  )
}
