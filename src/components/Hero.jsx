import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import momoImage from '../assets/momo.png'
import semiCircleImage from '../assets/semi_circle.png'
import one from '../assets/one.png'
import { useNavigate } from 'react-router'

const Hero = () => {
  const navigate = useNavigate();
  return (
    // Added overflow-hidden here to catch any escaping background elements
    <div className="w-full min-h-screen md:h-screen overflow-hidden bg-white">
      <div className="relative flex flex-col md:flex-row justify-between items-center gap-12 w-full h-full px-6 md:pl-24 py-12">
        
        {/* Left Content Side */}
        <div className="flex flex-col gap-6 max-w-xl z-10 w-full md:w-1/2">
          <span className="text-[#6B788E] font-semibold tracking-wider text-sm uppercase">
            Restaurant
          </span>
          
          <h1 className="text-[#101828] text-5xl md:text-6xl font-bold leading-tight font-proxima-nova">
            The <span className="text-white bg-cover bg-center px-4 py-1" style={{ backgroundImage: `url(${one})` }}>#One</span> <br /> 
            MoMo <span className="text-[#D95103]">Restaurant</span>
          </h1>

          <p className="font-proxima-nova text-lg text-gray-600 leading-relaxed">
            More than <span className="text-[#D95103] text-2xl font-bold">20+ Varieties</span> of MoMo available for you to choose from!
          </p>
          
          <div>
            <button  onClick={()=>{
              navigate('/menu')
            }} className="text-white bg-[#0C6967] hover:bg-[#0a5856] text-base font-semibold px-6 py-3.5 rounded-full active:scale-95 transition-all flex items-center gap-2 shadow-md hover:shadow-lg">
              Explore Food Menu <FaArrowRight size={12} />
            </button>
          </div>
        </div>  

        {/* Right Images Side */}
        {/* Changed h-full to a fixed/relative height container on mobile so images don't collapse */}
        <div className="relative w-full md:w-1/2 h-[350px] md:h-full flex items-center justify-center md:justify-end">
          
          {/* Semi Circle Background */}
          {/* Fixed the typo, converted dimensions to arbitrary classes, and pushed it partially off-screen */}
          <img 
            src={semiCircleImage} 
            alt="semi_circle" 
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[700px] md:h-[700px] max-w-none translate-x-[20%] md:translate-x-[15%] pointer-events-none object-contain" 
          />
          
          {/* MoMo Foreground Image */}
          {/* Made sizes responsive so it doesn't break smaller mobile screens */}
          <img 
            src={momoImage} 
            alt="Delicious MoMo" 
            className="relative z-10 w-[85%] max-w-[550px] md:w-[622px] md:h-[434px] object-contain md:mr-12 drop-shadow-2xl transform hover:scale-105 transition-transform duration-300" 
          />
        </div>

      </div>
    </div>
  )
}

export default Hero