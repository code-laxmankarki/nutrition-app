export type Meal = {
  name: string
  mealType: 'Breakfast' | 'Lunch' | 'Dinner'
  calories: number
  protein: number
  description: string
  ingredients: string[]
  image: string
}

export const meals: Meal[] = [
  {
    name: 'Moong Dal Chilla',
    mealType: 'Breakfast',
    calories: 320,
    protein: 18,
    description: 'A savory lentil pancake with vegetables and a fresh side salad.',
    ingredients: ['Moong dal', 'Onion', 'Tomato', 'Spinach', 'Mint chutney'],
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Mixed Vegetable Rice',
    mealType: 'Lunch',
    calories: 470,
    protein: 14,
    description: 'A balanced rice bowl with seasonal vegetables and mild Indian spices.',
    ingredients: ['Brown rice', 'Carrots', 'Beans', 'Peas', 'Yogurt'],
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Paneer and Chickpea Curry',
    mealType: 'Dinner',
    calories: 510,
    protein: 28,
    description: 'Paneer and chickpeas in a tomato-based curry with greens and whole grains.',
    ingredients: ['Paneer', 'Chickpeas', 'Tomato', 'Spinach', 'Whole-grain roti'],
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85',
  },
]
