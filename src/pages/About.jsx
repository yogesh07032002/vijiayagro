import React from 'react'
import AboutBanner from '../components/About/AboutBanner'
import AboutInfo from '../components/About/AboutInfo'
import AbouttwoHero from '../components/About/AbouttwoHero'
import AgroAbout from '../components/About/AgroAbout'
import VisionMission from '../components/About/VisionMission'
import AboutFeatures from '../components/About/AboutFeatures'

const About = () => {
  return (
    <div>
      <AboutBanner/>
      <AboutInfo/>
      <AgroAbout/>
      <VisionMission/>
      <AboutFeatures/>
    </div>
  )
}

export default About
