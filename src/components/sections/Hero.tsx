import { motion } from 'framer-motion'
import { ArrowRight, Droplets, Flame, Utensils } from 'lucide-react'
import dashboardScreen from '../../assets/dashboard.jpeg'
import { AppDownloadButtons } from '../common/AppDownloadButtons'
import { Container } from '../common/Container'
import { SmartphoneFrame } from '../common/SmartphoneFrame'

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <Container>
        <div className="hero-section__grid">
          <motion.div
            className="hero-section__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <p className="hero-section__eyebrow">YOUR PERSONAL NUTRITION COMPANION</p>
            <h1>Eat Better. Live Healthier. Feel Your Best.</h1>
            <p className="hero-section__description">
              Take control of your nutrition with personalized meal plans, smart food tracking,
              hydration monitoring and AI-powered nutrition guidance.
            </p>
            <div className="hero-section__actions">
              <a className="button button--primary" href="#app-preview">
                Download the App <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button button--secondary" href="#features">Explore Features</a>
            </div>
            <AppDownloadButtons />
          </motion.div>

          <motion.div
            className="hero-section__visual"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          >
            <div className="hero-section__glow" aria-hidden="true" />
            <motion.div
              className="hero-phone"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <SmartphoneFrame
                src={dashboardScreen}
                alt="Today dashboard in the Nutrition and Wellness app"
              />
            </motion.div>

            <motion.div
              className="floating-card floating-card--calories"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="floating-card__icon"><Flame size={18} /></span>
              <div><strong>1,850</strong><small>kcal daily target</small></div>
            </motion.div>

            <motion.div
              className="floating-card floating-card--water"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            >
              <span className="floating-card__icon floating-card__icon--mint"><Droplets size={18} /></span>
              <div><strong>40%</strong><small>Water intake</small></div>
            </motion.div>

            <div className="hero-section__orbit hero-section__orbit--one" aria-hidden="true"><Utensils size={16} /></div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
