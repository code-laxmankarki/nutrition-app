import { motion } from 'framer-motion'
import dashboardScreen from '../../assets/dashboard.jpeg'
import profileScreen from '../../assets/profile.jpeg'
import historyScreen from '../../assets/diet-history.jpeg'
import assistantScreen from '../../assets/ai-nutrition-chat.jpeg'
import hydrationScreen from '../../assets/water-intake.jpeg'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'
import { SmartphoneFrame } from '../common/SmartphoneFrame'

const screens = [
  { title: 'Today Dashboard', description: 'See daily targets, meals, hydration and meal suggestions in one clear view.', image: dashboardScreen },
  { title: 'User Profile', description: 'Keep your weight goal, body details and dietary preferences together.', image: profileScreen },
  { title: 'Diet History', description: 'Review weekly and monthly nutrition summaries and saved meal plans.', image: historyScreen },
  { title: 'AI Nutrition Assistant', description: 'Ask nutrition questions and explore practical meal recommendations.', image: assistantScreen },
  { title: 'Hydration Dashboard', description: 'Track water consumption, your daily goal and the next intake reminder.', image: hydrationScreen },
]

export function AppShowcase() {
  return (
    <section className="app-showcase section" id="app-preview">
      <Container>
        <SectionHeading
          eyebrow="APP PREVIEW"
          title="Your Nutrition Journey, All in One App"
          description="Explore the screens designed to help you plan meals, follow your nutrition targets and stay consistent."
          align="center"
        />
        <div className="app-showcase__grid">
          {screens.map((screen, index) => (
            <motion.article
              className="app-showcase-card"
              key={screen.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 5) * 0.07 }}
            >
              <SmartphoneFrame src={screen.image} alt={`${screen.title} app screen`} />
              <div className="app-showcase-card__copy">
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
