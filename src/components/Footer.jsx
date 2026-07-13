import React from "react";
import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-100 flex flex-col items-center">
      {/* 
        Main Container: 
        Matches design constraints: max-width 1440px, top/bottom padding 56px, 
        and left/right padding 156px on desktop layouts.
      */}
      <div className="w-full max-w-[1440px] px-6 py-10 md:px-[156px] md:py-[56px] flex flex-col gap-[40px]">
        {/* Top Section: Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Column 1: Brand Info (Takes 5 spans on desktop for readability) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Momos Logo" className="h-8 w-8" />
              <h5 className="text-xl font-bold text-[#0C6967] font-[proxima-nova]">
                Momos
              </h5>
            </div>
            <p className="font-[proxima-nova] text-[15px] text-[#6B788E] leading-relaxed max-w-sm">
              Bringing you the authentic taste of the Himalayas. From classic
              steamed to fiery chili varieties, we craft every single MoMo by
              hand with fresh ingredients and love.
            </p>
          </div>

          {/* Column 2: Momos Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h6 className="text-gray-900 font-bold text-[16px] tracking-wide font-[proxima-nova]">
              Momos
            </h6>
            <ul className="flex flex-col gap-2.5 text-[14px] font-medium text-[#6B788E]">
              <li>
                <a
                  href="/about"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/menu"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  Our Menu
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legals Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h6 className="text-gray-900 font-bold text-[16px] tracking-wide font-[proxima-nova]">
              Legals
            </h6>
            <ul className="flex flex-col gap-2.5 text-[14px] font-medium text-[#6B788E]">
              <li>
                <a
                  href="/terms"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/support"
                  className="hover:text-[#0C6967] transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us / Socials */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h6 className="text-gray-900 font-bold text-[16px] tracking-wide font-[proxima-nova]">
              Follow Us
            </h6>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
              >
                <FaFacebookF size={16} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
              >
                <FaTiktok size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <hr className="border-gray-200" />

        {/* Bottom Section: Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-center py-2">
          <p className="text-[14px] font-medium text-[#6B788E] text-center font-[proxima-nova]">
            Copyright © 2026 Everest Momo Pvt Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
