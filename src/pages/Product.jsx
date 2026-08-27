import React from 'react'
import ProductHero from '../components/product/ProductHero'
import SeedsSection from '../components/product/SeedsSection'
import FertilizersPremium from '../components/product/FertilizersPremium'
import PesticidesPremium from '../components/product/PesticidesPremium'
import FruitSection from '../components/product/FruitSection'
import VegetableSection from '../components/product/VegetableSection'


const Product = () => {
  return (
    <div>
      
      <ProductHero/>
      <FruitSection/>
      <VegetableSection/>
      <SeedsSection/>
      <FertilizersPremium/>
      <PesticidesPremium/>
      
    </div>
  )
}

export default Product
