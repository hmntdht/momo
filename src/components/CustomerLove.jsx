import React from 'react'
import pngwing from '../assets/pngwing.png'
import { useNavigate } from 'react-router'

const CustomerLove = () => {
    const navigate = useNavigate();
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-20">
      
      {/* Left Side: Image container */}
      <div className="flex-shrink-0 max-w-xs sm:max-w-md md:max-w-lg">
        <img 
          src={pngwing} 
          alt="Why Customers Love Us" 
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Right Side: Content */}
      <div className="flex flex-col items-start max-w-xl text-left">
        <h2 className="font-proxima-nova font-bold text-3xl md:text-[39px] text-[#0A2540] leading-tight mb-4">
          Why Customers <span className="text-[#D95103]">Love Us</span>
        </h2>
        
        <p className="text-[#697A8D] font-normal text-base md:text-[17px] leading-relaxed mb-6">
          Lorem ipsum dolor sit amet consectetur. Sed diam dolor 
          vivamus nibh fermentum vulputate tortor. Egestas facilisi luctus 
          turpis arcu dignissim. Amet neque enim etiam purus id. Tortor 
          sit orci blandit cursus turpis.
        </p>

        <button onClick={() => navigate('/not-found')} className="flex items-center gap-2 bg-[#0E6865] hover:bg-[#0A4E4C] text-white font-medium px-6 py-3 rounded-full transition-colors duration-200 group">
          <span>Explore Our Story</span>
          <svg 
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </button>
      </div>

    </section>
  )
}

export default CustomerLove