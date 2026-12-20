export type Feature = {
  title: string
  description: string
  icon: 'calendar' | 'calories' | 'pie' | 'sparkles' | 'water' | 'history' | 'profile' | 'recipes'
}

export const features: Feature[] = [
  { title: 'Personalized Meal Planning', description: 'Daily meal plans, food suggestions and meal recommendations tailored to your preferences.', icon: 'calendar' },
  { title: 'Calorie Tracking', description: 'View daily calorie targets, consumed calories and the remaining amount at a glance.', icon: 'calories' },
  { title: 'Macronutrient Tracking', description: 'Follow protein, carbohydrate and fat targets with clear daily progress.', icon: 'pie' },
  { title: 'AI Nutrition Assistant', description: 'Ask nutrition questions and explore meal and food recommendations.', icon: 'sparkles' },
  { title: 'Hydration Monitoring', description: 'Set a water goal, record intake and receive your next intake reminder.', icon: 'water' },
  { title: 'Diet History', description: 'Review weekly and monthly history, summaries and saved meal plans.', icon: 'history' },
  { title: 'Health Profile', description: 'Keep weight goals, body details, diet preferences and budget together.', icon: 'profile' },
  { title: 'Recipe Suggestions', description: 'Discover meal suggestions, recipe details and balanced food combinations.', icon: 'recipes' },
]
