export type FAQItem = {
  question: string
  answer: string
}

export const faqItems: FAQItem[] = [
  { question: 'What is the DietSathii application?', answer: 'It is a mobile nutrition companion for meal planning, calorie and macronutrient tracking, diet history, AI nutrition guidance and water intake monitoring. DietSathii is developed and operated by Noventara Technology.' },
  { question: 'How does personalized meal planning work?', answer: 'The application presents daily meal suggestions and saved diet plans based on the nutrition profile and preferences configured in the mobile app.' },
  { question: 'Can I track calories and macronutrients?', answer: 'Yes. The app provides daily calorie targets and tracking views for protein, carbohydrates and fat.' },
  { question: 'How does the AI Nutrition Assistant work?', answer: 'The assistant helps answer nutrition questions and suggest meals, food combinations and recipes. Product demonstrations on this website are illustrative and do not send data to a live AI service.' },
  { question: 'Can I track my daily water intake?', answer: 'Yes. The hydration dashboard shows a daily water goal, consumed amount, remaining intake and a next reminder.' },
  { question: 'Can I view my previous diet plans?', answer: 'Yes. Diet History includes weekly and monthly views, average nutrition summaries and saved diet plans.' },
  { question: 'Is the application available on Android and iOS?', answer: 'The application is designed for Android and iOS. Production store availability is subject to the configured App Store and Google Play listings.' },
  { question: 'How can I download the application?', answer: 'Use the Google Play or Apple App Store buttons on this website. Store links are configurable and can be updated when the production URLs are available.' },
]
