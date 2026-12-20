import { motion } from 'framer-motion'
import { Download, SlidersHorizontal, Utensils, ChartNoAxesColumnIncreasing } from 'lucide-react'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

const steps = [
  { title: 'Download the App', description: 'Get the mobile application from Google Play or the App Store.', icon: Download },
  { title: 'Set Up Your Nutrition Profile', description: 'Use the app to set your nutrition goals and dietary preferences.', icon: SlidersHorizontal },
  { title: 'Get Personalized Meal Plans', description: 'Explore daily suggestions and meals suited to your plan.', icon: Utensils },
  { title: 'Track Your Nutrition and Progress', description: 'Monitor meals, macros, hydration and historical nutrition summaries.', icon: ChartNoAxesColumnIncreasing },
]

export function HowItWorks() {
  return (
    <section className="how-it-works section" id="how-it-works">
      <Container>
        <SectionHeading eyebrow="HOW IT WORKS" title="Your Journey to Better Nutrition Starts Here" align="center" />
        <div className="steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.article
                className="step-card"
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
              >
                <span className="step-card__number">0{index + 1}</span>
                <span className="step-card__icon"><Icon size={23} /></span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
