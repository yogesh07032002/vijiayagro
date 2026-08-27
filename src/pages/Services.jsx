import React from 'react'
import HeroService from '../components/services/HeroService'
import ServicesCards from '../components/services/ServicesCards'
import WhyChooseUs from '../components/services/WhyChooseUs'

const Services = () => {
  return (
    <div>
      <HeroService/>
      <ServicesCards/>
      <WhyChooseUs/>
    </div>
  )
}

export default Services
