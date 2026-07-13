import React from 'react'
import Recipies from '../components/Recipies'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import CustomerLove from '../components/CustomerLove'
import GetInTouch from '../components/GetInTouch'
import MapSection from '../components/MapSection'


const Home = () => {
  return (
      <div> 
        <Hero />
        <CustomerLove />
        <Recipies />
        <GetInTouch />
        <MapSection />
        <Footer />
      </div>
     
  )
}

export default Home