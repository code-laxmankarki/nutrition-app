import { motion } from 'framer-motion'
import { Droplets, Salad, Sparkles, UtensilsCrossed } from 'lucide-react'
import { Container } from '../common/Container'

const highlights = [
  { title: 'Personalized Diet Plans', icon: Salad },
  { title: 'Smart Nutrition Tracking', icon: UtensilsCrossed },
  { title: 'AI Nutrition Assistance', icon: Sparkles },
  { title: 'Hydration Monitoring', icon: Droplets },
]

export function Highlights() {
  return (
    <section className="highlights" aria-label="Application highlights">
      <Container>
        <div className="highlights__grid">
          {highlights.map(({ title, icon: Icon }, index) => (
            <motion.div
              className="highlight-card"
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <span className="highlight-card__icon"><Icon size={21} strokeWidth={2} /></span>
              <strong>{title}</strong>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
