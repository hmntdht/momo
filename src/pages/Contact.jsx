import React from 'react'
import Footer from '../components/Footer'
import MapSection from '../components/MapSection'
import GetInTouch from '../components/GetInTouch'
import OurContact from '../components/OurContact'
const Contact = () => {
  return (
    <div>
      <OurContact />  
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center justify-items-center max-w-7xl mx-auto px-4">
  <MapSection />
  <GetInTouch />
</div>
      <Footer />  
    </div>
  )
}

export default Contact
