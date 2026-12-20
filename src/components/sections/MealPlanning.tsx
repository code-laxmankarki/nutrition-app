import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChefHat } from 'lucide-react'
import { meals, type Meal } from '../../data/meals'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'
import { Modal } from '../ui/Modal'

export function MealPlanning() {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null)

  return (
    <section className="meal-planning section">
      <Container>
        <SectionHeading
          eyebrow="MEAL PLANNING"
          title="Discover a Better Way to Plan Your Meals"
          description="Explore sample meals for a balanced day, with configurable nutrition information."
          align="center"
        />
        <div className="meal-grid">
          {meals.map((meal, index) => (
            <motion.article
              className="meal-card"
              key={meal.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.44, delay: index * 0.08 }}
            >
              <div className="meal-card__image">
                <img src={meal.image} alt={meal.name} loading="lazy" />
                <span>{meal.mealType}</span>
              </div>
              <div className="meal-card__body">
                <h3>{meal.name}</h3>
                <p>{meal.description}</p>
                <div className="meal-card__meta">
                  <span><strong>{meal.calories}</strong> kcal</span>
                  <span><strong>{meal.protein}g</strong> protein</span>
                </div>
                <button className="text-button" type="button" onClick={() => setSelectedMeal(meal)}>
                  View Recipe <ArrowRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>

      <Modal open={Boolean(selectedMeal)} title={selectedMeal?.name ?? ''} onClose={() => setSelectedMeal(null)}>
        {selectedMeal && (
          <>
            <div className="recipe-modal__image"><img src={selectedMeal.image} alt="" /></div>
            <div className="recipe-modal__meta">
              <span><ChefHat size={16} /> {selectedMeal.mealType}</span>
              <span>{selectedMeal.calories} kcal</span>
              <span>{selectedMeal.protein}g protein</span>
            </div>
            <p>{selectedMeal.description}</p>
            <h3>Ingredients</h3>
            <ul>{selectedMeal.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
          </>
        )}
      </Modal>
    </section>
  )
}
