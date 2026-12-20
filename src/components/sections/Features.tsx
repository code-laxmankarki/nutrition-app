import { motion } from 'framer-motion'
import {
  CalendarDays,
  Flame,
  ChartPie,
  Sparkles,
  Droplets,
  History,
  UserRound,
  CookingPot,
} from 'lucide-react'
import { features } from '../../data/features'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

const icons = {
  calendar: CalendarDays,
  calories: Flame,
  pie: ChartPie,
  sparkles: Sparkles,
  water: Droplets,
  history: History,
  profile: UserRound,
  recipes: CookingPot,
}

export function Features() {
  return (
    <section className="features section" id="features">
      <Container>
        <SectionHeading
          eyebrow="FEATURES"
          title="Everything You Need for Better Nutrition"
          description="Simple tools to help you understand your food, improve your eating habits and stay consistent."
          align="center"
        />
        <div className="features__grid">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon]
            return (
              <motion.article
                className="feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: (index % 4) * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <span className="feature-card__icon"><Icon size={22} /></span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
