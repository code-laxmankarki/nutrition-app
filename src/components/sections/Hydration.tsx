import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Droplets, Plus } from 'lucide-react'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

export function Hydration() {
  const target = 2500
  const [consumed, setConsumed] = useState(1000)
  const percent = useMemo(() => Math.min(Math.round((consumed / target) * 100), 100), [consumed])
  const remaining = Math.max(target - consumed, 0)

  const addWater = () => setConsumed((value) => Math.min(value + 250, target))

  return (
    <section className="hydration section">
      <Container>
        <div className="hydration__grid">
          <motion.div
            className="hydration__dashboard"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="hydration-ring" style={{ '--water-progress': `${percent * 3.6}deg` } as React.CSSProperties}>
              <div className="hydration-ring__inner">
                <Droplets size={24} />
                <strong>{percent}%</strong>
                <small>hydrated</small>
              </div>
            </div>
            <div className="hydration__stats">
              <div><small>Daily target</small><strong>{target.toLocaleString()} ml</strong></div>
              <div><small>Consumed</small><strong>{consumed.toLocaleString()} ml</strong></div>
              <div><small>Remaining</small><strong>{remaining.toLocaleString()} ml</strong></div>
            </div>
          </motion.div>

          <div className="hydration__copy">
            <SectionHeading
              eyebrow="HYDRATION"
              title="Stay Hydrated. Stay Healthy."
              description="Track your water target and see intake progress update in this interactive demonstration."
            />
            <div className="hydration__reminder">
              <span><Bell size={18} /></span>
              <div><small>Next intake reminder</small><strong>In 45 minutes</strong></div>
            </div>
            <button className="button button--primary" type="button" onClick={addWater} disabled={consumed >= target}>
              <Plus size={18} /> {consumed >= target ? 'Daily goal reached' : 'Add 250 ml'}
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
