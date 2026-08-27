import React from 'react'
import HeroSection from '../components/Home/HeroSection'
import AgroFeatures from '../components/Home/AgroFeatures'
import AboutSection from '../components/Home/AboutSection'
import ServicesPreview from '../components/Home/ServicesPreview'
import TopFeatures from '../components/Home/TopFeatures'

import ContactCTA from '../components/Home/ContactCTA'
import AgroTestimonials from '../components/Home/AgroTestimonials'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <AboutSection/>
      <TopFeatures/>
      <ServicesPreview/>
      
      <ContactCTA/>
      <AgroTestimonials/>
    </div>
  )
}

export default Home
