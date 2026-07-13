import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "../components/Footer";
import { useNavigate } from "react-router";
import ScanMe from "../components/ScanMe";
import { useContext } from "react";
import { CartContext } from "../context/CartContextProvider";
import ScreenLoader from "../components/LoadingScreen";

const Menu = () => {
  const [recipies, setRecipies] = useState([]);
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === "undefined") return false;
    return !localStorage.getItem("menuFirstVisitSeen");
  });
  const navigate = useNavigate();

  const { state, dispatch } = useContext(CartContext);

  const getRecipies = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes");
      setRecipies(response.data.recipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  useEffect(() => {
    if (!isLoading) {
      getRecipies();
      return;
    }

    const timer = window.setTimeout(() => {
      localStorage.setItem("menuFirstVisitSeen", "true");
      setIsLoading(false);
      getRecipies();
    }, 6000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isLoading]);

  // Helper function to simulate badges based on recipe data/index
  const getBadge = (index) => {
    if (index === 0) return { label: "New", styles: "bg-[#E05305] text-white" };
    if (index === 1)
      return { label: "Popular", styles: "bg-[#C11F1F] text-white" };
    if (index === 3)
      return { label: "Recommended", styles: "bg-[#0070E0] text-white" };
    return null;
  };

  if (isLoading) {
    return (
      <ScreenLoader />
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <h1 className="font-['Alex_Brush',_cursive] font-normal text-[64px] leading-[120%] text-[#0C6967] pt-8 pb-4 text-center">
        Our Menu
      </h1>

      {/* Tagline combined into a single paragraph block to wrap naturally with bold weights */}
      <p className="font-proxima-nova font-bold text-[31px] text-center max-w-4xl mx-auto py-2 px-6 leading-[140%]">
        <span className="text-[#D95103]">
          Our menu is more than just momos,{" "}
        </span>
        <span className="text-[#101828]">
          with a variety of dishes to cater to all tastes and preferences.
        </span>
      </p>

      <ScanMe />

      {recipies.length > 0 ? (
        /* Styled outer container with the thin blue border matching your image */
        <div className="max-w-5xl mx-auto  p-8 my-8 rounded-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 justify-items-center">
            {recipies.map((recipe, index) => {
              const badge = getBadge(index);
              return (
                <div
                  key={recipe.id}
                  onClick={() =>
                    navigate(`/menu/${recipe.id}`, { state: { recipe } })
                  }
                  className="flex flex-col items-center text-center cursor-pointer max-w-sm w-full group"
                >
                  {/* Image & Badge Wrapper */}
                  <div className="relative flex flex-col items-center mb-4 w-full h-56 justify-center">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-52 h-52 object-cover rounded-full shadow-inner transform group-hover:scale-105 transition-transform duration-200"
                    />
                    {badge && (
                      <span
                        className={`absolute bottom-0 px-5 py-1 text-sm font-semibold rounded-full shadow-sm tracking-wide ${badge.styles}`}
                      >
                        {badge.label}
                      </span>
                    )}
                  </div>

                  {/* Recipe Name */}
                  <h2 className="text-[22px] font-bold text-[#111827] mb-1 font-proxima-nova">
                    {recipe.name}
                  </h2>

                  {/* Price */}
                  <div className="flex items-center justify-between gap-4 py-3">
                    <p className="text-[24px] font-bold text-[#D95103] font-proxima-nova">
                      रु{" "}
                      {recipe.cookTimeMinutes * recipe.prepTimeMinutes || 200}
                    </p>

                    <button onClick={(e) => {
                      e.stopPropagation();
                     dispatch({ type: "ADD_TO_CART", payload: recipe });
                    }} className="bg-[#D95103] text-white px-4 py-2 rounded-full font-semibold hover:bg-[#b84202] transition-colors active:scale-95 shadow-md">
                      Add to Cart
                    </button>
                  </div>
                  {/* Description */}
                  <p className="text-[14px] leading-relaxed text-gray-500 font-normal px-4 max-w-[320px]">
                    (Freshly Steamed Buff Momos made from whole wheat and
                    kneaded with beta Carotene Rich Vegetable Juice)
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 my-12">No recipes available.</p>
      )}
      <Footer />
    </div>
  );
};

export default Menu;
