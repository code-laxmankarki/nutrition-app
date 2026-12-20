import { motion } from 'framer-motion'
import { CalendarCheck, ChartLine, Droplets, Eye, Scale, Utensils } from 'lucide-react'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

const benefits = [
  { title: 'Better food awareness', icon: Eye },
  { title: 'Balanced nutrition', icon: Scale },
  { title: 'Healthy eating habits', icon: Utensils },
  { title: 'Consistent hydration', icon: Droplets },
  { title: 'Progress monitoring', icon: ChartLine },
  { title: 'Personalized meal planning', icon: CalendarCheck },
]

export function Benefits() {
  return (
    <section className="benefits section">
      <Container>
        <div className="benefits__grid">
          <motion.div className="benefits__visual" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85"
              alt="Balanced meal with colorful fresh ingredients"
              loading="lazy"
            />
            <div className="benefits__badge"><strong>One meal</strong><span>at a healthier time</span></div>
          </motion.div>
          <div className="benefits__copy">
            <SectionHeading eyebrow="NUTRITION BENEFITS" title="Build Healthier Habits, One Meal at a Time" />
            <div className="benefits__list">
              {benefits.map(({ title, icon: Icon }) => (
                <div className="benefit-item" key={title}><span><Icon size={18} /></span><strong>{title}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
