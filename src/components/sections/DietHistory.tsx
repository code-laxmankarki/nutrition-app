import { useState } from 'react'
import { CalendarDays, Flame, Dumbbell } from 'lucide-react'
import { dietHistory } from '../../data/nutrition'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

export function DietHistory() {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const data = dietHistory[period]

  return (
    <section className="diet-history section">
      <Container>
        <SectionHeading
          eyebrow="DIET HISTORY"
          title="Review Your Nutrition Progress"
          description="Switch between weekly and monthly sample history."
          align="center"
        />
        <div className="history-panel">
          <div className="history-panel__toolbar">
            <div className="history-tabs" role="tablist" aria-label="Diet history period">
              <button className={period === 'week' ? 'history-tab history-tab--active' : 'history-tab'} type="button" role="tab" aria-selected={period === 'week'} onClick={() => setPeriod('week')}>Week</button>
              <button className={period === 'month' ? 'history-tab history-tab--active' : 'history-tab'} type="button" role="tab" aria-selected={period === 'month'} onClick={() => setPeriod('month')}>Month</button>
            </div>
          </div>

          <div className="history-summary">
            <div><span className="history-summary__icon"><Flame size={18} /></span><small>Average calories</small><strong>{data.averageCalories} kcal</strong></div>
            <div><span className="history-summary__icon"><Dumbbell size={18} /></span><small>Average protein</small><strong>{data.averageProtein} g</strong></div>
            <div><span className="history-summary__icon"><CalendarDays size={18} /></span><small>Saved diet plans</small><strong>{data.savedPlans}</strong></div>
          </div>

          <div className="history-dates">
            {data.dates.map((date) => (
              <button type="button" key={date} className="history-date">
                <span>{date}</span>
                <strong>{period === 'week' ? 'View plan' : 'Summary'}</strong>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
