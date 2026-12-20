import './App.css'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { Highlights } from './components/sections/Highlights'
import { Features } from './components/sections/Features'
import { AppShowcase } from './components/sections/AppShowcase'
import { NutritionDashboard } from './components/sections/NutritionDashboard'
import { MealPlanning } from './components/sections/MealPlanning'
import { AIAssistant } from './components/sections/AIAssistant'
import { Hydration } from './components/sections/Hydration'
import { DietHistory } from './components/sections/DietHistory'
import { HowItWorks } from './components/sections/HowItWorks'
import { Benefits } from './components/sections/Benefits'
import { DownloadCTA } from './components/sections/DownloadCTA'
import { Testimonials } from './components/sections/Testimonials'
import { FAQ } from './components/sections/FAQ'
import { Footer } from './components/layout/Footer'
import { Helmet } from 'react-helmet-async'
import { siteConfig } from './config/siteConfig'

function App() {
  return (
    <>
      <Helmet>
        <title>{siteConfig.appName} - Better Nutrition, Every Day</title>
        <meta name="description" content={siteConfig.description} />
        <meta property="og:title" content={`${siteConfig.appName} - Better Nutrition, Every Day`} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={siteConfig.appName} />
        <meta name="twitter:card" content="summary" />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Features />
        <AppShowcase />
        <NutritionDashboard />
        <MealPlanning />
        <AIAssistant />
        <Hydration />
        <DietHistory />
        <HowItWorks />
        <Benefits />
        <DownloadCTA />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

export default App
