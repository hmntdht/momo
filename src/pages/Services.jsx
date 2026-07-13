import React from 'react'
import { useNavigate } from 'react-router'
import Footer from '../components/Footer'
import image1 from '../assets/image1.png'
import image2 from '../assets/image2.jpg'
import partyImage from '../assets/cafe.jpg'
import qrCodeImage from '../assets/qr.png'


const Services = () => {
  const navigate = useNavigate()

  return (
    <div className="bg-white text-gray-800 font-sans">
      
      {/* Section 1: Header / Our Services */}
      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-teal-600 font-serif italic text-2xl mb-2">Our Services</h2>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
            Knowing Our Customers' Needs
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            We're <span className="text-orange-600">more than just momos.</span>
            <br />
            We're a full-service dining experience.
          </h1>
        </div>
        <div className=" ">
          {/* Chef Image placeholder */}
          <img 
            src={image1} 
            alt="Chef making ok sign" 
            className="w-95 h-[416.17px]"
          />
        </div>
      </section>

      {/* Section 2: Dine With Us Banner */}
      <section className="relative w-full h-[400px] bg-gray-900 text-white flex items-center">
        {/* Background Image */}
        <img 
          src={image2} 
          alt="Delicious momos spread" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative max-w-6xl mx-auto px-6 z-10 w-full">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Dine With Us</h2>
          <p className="text-gray-200 max-w-md mb-6">
            Enjoy our momos in the comfort of your own home with our delivery services.
          </p>
          <button onClick={() => navigate('/not-found')} className="flex items-center gap-2 bg-teal-700 hover:bg-teal-800 transition px-5 py-2.5 rounded-full text-sm font-semibold">
            {/* Play Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch the Video
          </button>
        </div>
      </section>

      {/* Section 3: Private Party & Catering */}
      <section className="max-w-5xl mx-auto px-6 py-20 space-y-20">
        
        {/* Private Party Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              {/* Party Icon Placeholder */}
              <span className="text-2xl text-orange-500">🎉</span>
              <h3 className="text-2xl font-bold text-gray-900">Private Party</h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac adipiscing. 
              Leo odio tincidunt ipsum magna lacus viverra tincidunt.
            </p>
            {/* QR Code Block */}
            <div className="flex items-center justify-between border border-gray-100 rounded-xl p-4 shadow-sm bg-white max-w-xs">
              <div>
                <p className="text-teal-700 font-bold text-sm">Scan the QR code</p>
                <p className="text-gray-400 text-xs">You can also check about the service</p>
              </div>
              <img src={qrCodeImage} alt="QR Code" className="w-12 h-12" />
            </div>
          </div>
          
          <div className="flex-1 relative">
            <img src={partyImage} alt="Private Party Event" className="w-full h-72 object-cover rounded-2xl shadow-md" />
            {/* Carousel Dots indicator simulation */}
            <div className="flex justify-center gap-1.5 mt-3">
              <span className="w-4 h-1.5 bg-gray-800 rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
            </div>
          </div>
        </div>

       
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="flex-1 relative">
            <img src={partyImage} alt="Catering Event" className="w-full h-72 object-cover rounded-2xl shadow-md" />
            <div className="flex justify-center gap-1.5 mt-3">
              <span className="w-4 h-1.5 bg-gray-800 rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              {/* Chef Hat Icon Placeholder */}
              <span className="text-2xl text-orange-500">👨‍🍳</span>
              <h3 className="text-2xl font-bold text-gray-900">Catering</h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac adipiscing. 
              Leo odio tincidunt ipsum magna lacus viverra tincidunt.
            </p>
            {/* QR Code Block */}
            <div className="flex items-center justify-between border border-gray-100 rounded-xl p-4 shadow-sm bg-white max-w-xs">
              <div>
                <p className="text-teal-700 font-bold text-sm">Scan the QR code</p>
                <p className="text-gray-400 text-xs">You can also check about the service</p>
              </div>
              <img src={qrCodeImage} alt="QR Code" className="w-12 h-12" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Call to Action / Queries */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-10 text-center shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Got any Queries?</h3>
          <p className="text-gray-400 text-xs max-w-md mx-auto mb-6">
            If you have any queries, send us a message. Our friendly team would love to hear from you.
          </p>
          <button onClick={() => navigate('/not-found')} className="bg-teal-800 hover:bg-teal-900 text-white transition px-8 py-2.5 rounded-full text-sm font-semibold">
            Get In Touch
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Services