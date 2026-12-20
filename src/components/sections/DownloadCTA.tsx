import { Apple, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import dashboardScreen from '../../assets/dashboard.jpeg'
import hydrationScreen from '../../assets/water-intake.jpeg'
import { siteConfig } from '../../config/siteConfig'
import { Container } from '../common/Container'
import { SmartphoneFrame } from '../common/SmartphoneFrame'

export function DownloadCTA() {
  return (
    <section className="download-cta section" id="download">
      <Container>
        <div className="download-cta__panel">
          <motion.div className="download-cta__copy" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
            <p className="download-cta__eyebrow">AVAILABLE FOR MOBILE</p>
            <h2>Your Healthier Journey Starts Today</h2>
            <p>Make better food choices, stay on top of your nutrition and build healthier habits with our mobile application.</p>
            <div className="download-cta__buttons">
              <a className="store-button" href={siteConfig.googlePlayUrl === '#' ? '#download' : siteConfig.googlePlayUrl}>
                <Play size={22} fill="currentColor" />
                <span><small>GET IT ON</small><strong>Google Play</strong></span>
              </a>
              <a className="store-button" href={siteConfig.appStoreUrl === '#' ? '#download' : siteConfig.appStoreUrl}>
                <Apple size={24} fill="currentColor" />
                <span><small>Download on the</small><strong>App Store</strong></span>
              </a>
            </div>
          </motion.div>
          <motion.div className="download-cta__phones" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
            <div className="download-phone download-phone--back"><SmartphoneFrame src={hydrationScreen} alt="Hydration dashboard app screen" /></div>
            <div className="download-phone download-phone--front"><SmartphoneFrame src={dashboardScreen} alt="Today dashboard app screen" /></div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
