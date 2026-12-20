import { motion } from 'framer-motion'
import { BarChart3, Flame, Utensils } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { calorieChart, nutritionDemo } from '../../data/nutrition'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

function ProgressRing() {
  const percent = Math.round((nutritionDemo.caloriesConsumed / nutritionDemo.calorieGoal) * 100)
  return (
    <div className="calorie-ring" style={{ '--progress': `${percent * 3.6}deg` } as React.CSSProperties}>
      <div className="calorie-ring__inner">
        <Flame size={20} />
        <strong>{nutritionDemo.caloriesConsumed}</strong>
        <small>of {nutritionDemo.calorieGoal} kcal</small>
      </div>
    </div>
  )
}

export function NutritionDashboard() {
  const remaining = nutritionDemo.calorieGoal - nutritionDemo.caloriesConsumed

  const macros = [
    { label: 'Protein', data: nutritionDemo.protein, color: '#41966C' },
    { label: 'Carbohydrates', data: nutritionDemo.carbohydrates, color: '#B7DC76' },
    { label: 'Fat', data: nutritionDemo.fat, color: '#EBA63D' },
  ]

  return (
    <section className="nutrition-dashboard section">
      <Container>
        <SectionHeading
          eyebrow="DAILY NUTRITION"
          title="Understand Your Nutrition at a Glance"
          description="A demonstration of the Today dashboard, using clearly labeled sample values."
          align="center"
        />
        <motion.div
          className="nutrition-dashboard__panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="nutrition-dashboard__summary">
            <div className="calorie-ring-column">
              <ProgressRing />
              <div className="calorie-meta">
                <span><small>Consumed</small><strong>{nutritionDemo.caloriesConsumed} kcal</strong></span>
                <span><small>Remaining</small><strong>{remaining} kcal</strong></span>
              </div>
            </div>

            <div className="macro-list">
              {macros.map((macro) => {
                const percent = Math.round((macro.data.consumed / macro.data.goal) * 100)
                return (
                  <div className="macro-item" key={macro.label}>
                    <div className="macro-item__label">
                      <strong>{macro.label}</strong>
                      <span>{macro.data.consumed} / {macro.data.goal} g</span>
                    </div>
                    <div className="macro-item__track">
                      <motion.div
                        className="macro-item__fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.min(percent, 100)}%` }}
                        viewport={{ once: true }}
                        style={{ background: macro.color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="nutrition-dashboard__details">
            <div className="chart-card">
              <div className="panel-heading"><span><BarChart3 size={19} /> Daily nutrition</span><small>Sample day</small></div>
              <div className="chart-card__chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={calorieChart} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}>
                    <CartesianGrid stroke="#E3F3EF" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#718078', fontSize: 11 }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: '#718078', fontSize: 11 }} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: '#EFF5F0' }} />
                    <Bar dataKey="calories" fill="#153D32" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="meal-summary">
              <div className="panel-heading"><span><Utensils size={19} /> Today’s meals</span><strong>{nutritionDemo.mealCount}</strong></div>
              {calorieChart.map((meal) => (
                <div className="meal-summary__row" key={meal.name}>
                  <span>{meal.name}</span>
                  <strong>{meal.calories} kcal</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
