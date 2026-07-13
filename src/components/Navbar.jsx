import React, { useState } from "react";
import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router";
import { useAuth0 } from "@auth0/auth0-react"; // Note: Make sure 'react-router' supports these in your version, typically 'react-router-dom' is used.

const Navbar = () => {
  const { user, isAuthenticated , logout } = useAuth0(); // Initialize Auth0 hook for authentication management
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Switched div to a span to make it valid HTML/JSX inside an anchor link */}
        <NavLink to="/">
          <span className="flex items-center gap-2 shrink-0">
            <img src="/logo.png" alt="Momos" className="h-8 w-8" />
            <h5 className="text-xl font-bold text-[#0C6967] font-[proxima-nova]">
              Momos
            </h5>
          </span>
        </NavLink>

        <div>
          <NavLink
            to="/about"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            About Us
          </NavLink>
          <NavLink
            to="/menu"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            Our Menus
          </NavLink>
          <NavLink
            to="/services"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            Our Services
          </NavLink>
          <NavLink
            to="/allergy-advice"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            Allergy Advice
          </NavLink>
          <NavLink
            to="/contact"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            Contact Us
          </NavLink>
          <NavLink
            to="/cart"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            Cart
          </NavLink>
        </div>

        {/* Right: socials + CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/not-found")}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
            >
              <FaFacebookF size={16} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/not-found")}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
            >
              <FaTiktok size={16} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/not-found")}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
            >
              <FaInstagram size={16} />
            </button>
          </div>
          <button
            onClick={() => navigate("/not-found")}
            className="bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Contact Us
          </button>

          {user && isAuthenticated ? (
            <>
            <button
              className="
    px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-700 bg-red-600 border-gray-200
    shadow-sm transition-all duration-200 ease-in-out
    hover:text-amber-600 hover:border-amber-200 hover:bg-amber-50/50 hover:shadow-md hover:scale-[1.02]
    active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2
  "
            onClick={() => {
              logout({ returnTo: window.location.origin });
            }}
            >
              Log Out
                   </button>
              <NavLink
            to="/profile"
            className="text-[#6B788E] px-3 py-2 rounded-md text-[14px] font-medium"
          >
            Profle
          </NavLink>
          </>
       
          ) : (
            <button
              onClick={() => {
                setShowLogin(!showLogin);
                navigate("/login");
              }}
              className="
    px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-700 bg-white border border-gray-200
    shadow-sm transition-all duration-200 ease-in-out
    hover:text-amber-600 hover:border-amber-200 hover:bg-amber-50/50 hover:shadow-md hover:scale-[1.02]
    active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2
  "
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
