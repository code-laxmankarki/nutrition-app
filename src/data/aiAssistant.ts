export type AssistantReply = {
  question: string
  answer: string
  highlights: string[]
}

export const assistantReplies: AssistantReply[] = [
  {
    question: 'Suggest a healthy breakfast',
    answer: 'A balanced breakfast can pair moong dal chilla with fresh fruit or yogurt.',
    highlights: ['Moong dal chilla', 'Fresh fruit', 'Unsweetened yogurt'],
  },
  {
    question: 'High-protein vegetarian meals',
    answer: 'Try paneer and chickpea curry, lentil and spinach dal, or tofu stir-fry.',
    highlights: ['Paneer and chickpea curry', 'Lentil and spinach dal', 'Tofu stir-fry'],
  },
  {
    question: 'Help me plan dinner',
    answer: 'For dinner, combine a protein-rich curry with vegetables and a whole-grain side.',
    highlights: ['Paneer or tofu', 'Mixed vegetables', 'Whole-grain roti'],
  },
  {
    question: 'Explain my nutrition goals',
    answer: 'Your daily goals bring calories, protein, carbohydrates and fats together to guide meals.',
    highlights: ['Daily calorie target', 'Protein goal', 'Balanced macros'],
  },
]
