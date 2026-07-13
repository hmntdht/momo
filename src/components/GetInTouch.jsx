import React from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Phone, Clock } from 'lucide-react';

const GetInTouch = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a]">
          Get <span className="text-[#d94e06]">In Touch</span>
        </h2>
        <p className="text-[#065f46] font-medium mt-2 text-lg">
          Our Friendly team would love to hear from you
        </p>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-5xl flex flex-col md:flex-row p-4 md:p-6 gap-8">
        
        {/* Left Side: Contact Information Panel */}
        <div className="bg-[#0b6661] text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between md:w-2/5 w-full">
          <div className="space-y-8">
            {/* Address */}
            <div>
              <div className="flex items-center gap-2 font-semibold text-lg mb-2">
                <MapPin className="w-5 h-5 text-teal-300" />
                <h3>Our Address</h3>
              </div>
              <p className="italic text-teal-50 text-sm leading-relaxed">
                New Baneshwor, Kathmandu, Bagmati,<br />Nepal
              </p>
            </div>

            {/* Contacts */}
            <div>
              <div className="flex items-center gap-2 font-semibold text-lg mb-3">
                <Phone className="w-5 h-5 text-teal-300" />
                <h3>Our Contacts</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium text-teal-200 mb-1">Mobile</h4>
                  <p className="italic">980 5689789</p>
                  <p className="italic">9841 275897</p>
                </div>
                <div>
                  <h4 className="font-medium text-teal-200 mb-1">Landline</h4>
                  <p className="italic">01-4783972</p>
                </div>
              </div>
            </div>

            {/* Service Time */}
            <div>
              <div className="flex items-center gap-2 font-semibold text-lg mb-3">
                <Clock className="w-5 h-5 text-teal-300" />
                <h3>Our Service Time</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-bold mb-1">MON - FRI</h4>
                  <p className="italic text-teal-50">10 am - 8 pm</p>
                </div>
                <div>
                  <h4 className="font-bold mb-1">SAT - SUN</h4>
                  <p className="italic text-teal-50">Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="mt-12 md:mt-0 pt-6">
            <p className="italic text-sm text-teal-100 mb-3">Get in touch in social networks</p>
            <div className="flex gap-4">
              {/* Facebook SVG */}
              <button type="button" onClick={() => navigate('/not-found')} className="hover:text-teal-200 transition-colors">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </button>
              
        
              {/* TikTok SVG */}
              <button type="button" onClick={() => navigate('/not-found')} className="hover:text-teal-200 transition-colors">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.44-4.13-1.24-.13-.08-.26-.17-.4-.27v6.33c0 3.37-2.11 6.64-5.43 7.55-3.8 1.15-8.08-1.03-9.33-4.75-1.45-3.95.84-8.68 4.79-9.8 1.13-.34 2.34-.34 3.47-.05v4.07c-1.24-.34-2.62-.06-3.6.74-.95.74-1.39 1.98-1.18 3.17.27 1.84 2 3.17 3.85 2.92 1.67-.14 3.03-1.53 3.03-3.21V0l.02.02z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="flex-1 py-2 px-2 md:px-4">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            
            {/* Name Fields Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">First Name</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-200 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0b6661]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Last Name</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-200 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0b6661]"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input 
                type="email" 
                className="w-full border border-gray-200 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0b6661]"
              />
            </div>

            {/* Dropdown Select Field */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">What can we do for you</label>
              <select 
                className="w-full border border-gray-200 rounded-lg p-3 text-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#0b6661] appearance-none"
                defaultValue=""
              >
                <option value="" disabled>Choose</option>
                <option value="support">Customer Support</option>
                <option value="business">Business Inquiry</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Phone Number Field with Custom Flag Section */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <div className="flex border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#0b6661]">
                <div className="flex items-center gap-1 bg-gray-50 border-r border-gray-200 px-3 py-3 text-sm text-gray-600 font-medium">
                  <span>🇳🇵</span> 
                  <span>+977</span>
                  <span className="text-xs text-gray-400 ml-1">▼</span>
                </div>
                <input 
                  type="tel" 
                  className="w-full p-3 text-gray-800 focus:outline-none"
                />
              </div>
            </div>

            {/* Message Field */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Message</label>
              <textarea 
                rows="4" 
                className="w-full border border-gray-200 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0b6661] resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button 
                type="submit" 
                onClick={() => navigate('/not-found')}
                className="bg-[#d94e06] hover:bg-[#b83f03] text-white font-medium py-3 px-8 rounded-full shadow-md transition-colors duration-200"
              >
                Send Message
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default GetInTouch;