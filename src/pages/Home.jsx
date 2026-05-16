import React from 'react'
import HeroSection from '../components/home/slider'
import Handpicked from '../components/home/handpicked'
import Catogry from '../components/home/catogries'
import CustomPc from '../components/home/customPc'
import FlashCards from '../components/home/flashCards'
import Macbook from '../components/home/macbook'
import Shipping from '../components/home/shipping'
import ViewProducts from '../components/home/viewProducds'

const Home = () => {
  return (
    <div>
    < HeroSection />
    <Handpicked />
    <Catogry />
    <CustomPc />
    <FlashCards />
    <Macbook />
    <Shipping />
    <ViewProducts />
    


    </div>
  )
}

export default Home
