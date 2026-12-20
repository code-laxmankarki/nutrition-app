export type Testimonial = {
  name: string
  role: string
  rating: number
  review: string
  isSample: boolean
}

export const testimonials: Testimonial[] = [
  {
    name: 'Sample User',
    role: 'Development sample',
    rating: 5,
    review: 'The meal overview makes it easier to understand what I have eaten and what I still need to plan.',
    isSample: true,
  },
  {
    name: 'Sample User',
    role: 'Development sample',
    rating: 5,
    review: 'I like having calorie targets, meals and hydration in one clear daily view.',
    isSample: true,
  },
  {
    name: 'Sample User',
    role: 'Development sample',
    rating: 4,
    review: 'The AI sample questions make it simple to explore practical meal ideas before using the app.',
    isSample: true,
  },
]
