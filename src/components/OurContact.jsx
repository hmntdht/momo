import React from 'react';

const OurContact = () => {
  return (
    <div className="bg-[#f9fbfb] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto text-center mb-12">
        {/* Top Decorative Title */}
        <h4 className="text-3xl md:text-4xl text-[#2d8a81] italic font-serif mb-2">
          Our Contact
        </h4>
        
        {/* Subtitle */}
        <p className="text-xs md:text-sm text-gray-400 tracking-[0.2em] font-semibold uppercase mb-3">
          GET IN TOUCH
        </p>
        
        {/* Main Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          <span className="text-[#e05915]">Our Friendly Team</span> would love to hear from you
        </h2>
      </div>

      {/* Grid Cards Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        
        {/* LOCATION CARD */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 min-h-[220px]">
          <div className="flex items-center gap-3 text-[#e05915] font-bold text-sm tracking-wider mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span>LOCATION</span>
          </div>
          <p className="text-[#4a5568] italic font-medium leading-relaxed text-[15px] pr-4">
            New Baneshwor -41201,<br />
            Kathmandu, Bagmati, Nepal
          </p>
        </div>

        {/* PHONE CARD */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 min-h-[220px]">
          <div className="flex items-center gap-3 text-[#e05915] font-bold text-sm tracking-wider mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 transform rotate-[15deg]">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            <span>PHONE</span>
          </div>
          
          <div className="space-y-3 text-[14px]">
            <div className="flex justify-between items-start">
              <span className="text-[#106056] font-bold">Mobile:</span>
              <div className="text-right font-bold text-gray-800">
                <p>(+977) 980 5689789</p>
                <p>(+977) 9841 275897</p>
              </div>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-[#106056] font-bold">Tel:</span>
              <span className="font-bold text-gray-800">01-4783972</span>
            </div>
          </div>
        </div>

        {/* SERVICE TIME CARD */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 min-h-[220px]">
          <div className="flex items-center gap-3 text-[#e05915] font-bold text-sm tracking-wider mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
            <span>SERVICE TIME</span>
          </div>

          <div className="space-y-3 text-[14px]">
            <div className="flex justify-between items-center">
              <span className="text-[#106056] font-bold tracking-wide">MON - FRI</span>
              <span className="italic font-bold text-gray-800">8 am - 8 pm</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#106056] font-bold tracking-wide">SAT - SUN</span>
              <span className="italic font-bold text-gray-800">Closed</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OurContact;