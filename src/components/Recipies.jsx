import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const Recipies = () => {
  const [data, setData] = useState({ recipes: [] });
  // State for the active category filter (Buff, Chicken, Veg)
  const [activeCategory, setActiveCategory] = useState("Buff");

  const getRecipies = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes?limit=3");
      const recipes = response.data.recipes;
      setData({ recipes });
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  useEffect(() => {
    getRecipies();
  }, []);

  const navigate = useNavigate();

  // Mock mapping prices/currency for demonstration to match the design style
  const mockPrices = [150, 180, 200];

  return (
    <section className="bg-white py-16 px-4 max-w-7xl mx-auto font-sans">
      {/* Header Section */}
      <div className="flex flex-col items-center mb-10 text-center">
        <h2 className="text-3xl md:text-[40px] font-bold text-[#1F2937] leading-tight mb-3">
          Our <span className="text-[#D97706]">Most Popular</span> Recipes
        </h2>
        <p className="text-gray-500 max-w-2xl text-base md:text-lg">
          Browse through a varieties of recipes with fresh ingredients selected only from the best places
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex justify-center gap-4 mb-14">
        {["Buff", "Chicken", "Veg"].map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-8 py-2 rounded-full border text-sm font-medium transition-all duration-200 ${
              activeCategory === category
                ? "border-[#1F2937] bg-white text-[#1F2937] shadow-sm ring-1 ring-[#1F2937]"
                : "border-gray-200 text-gray-700 hover:border-gray-400 bg-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Main Slider/Carousel Container */}
      <div className="relative flex items-center justify-between gap-4 max-w-5xl mx-auto">
        {/* Left Arrow Button */}
        <button onClick={() => navigate('/not-found')} className="hidden md:flex items-center justify-center min-w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-400 transition-colors bg-white shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
        </button>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-2">
          {data.recipes.map((recipe, index) => {
            // Modify recipe name safely if they are from the general API to resemble the design
            const isFirstWordBuff = recipe.name.toLowerCase().startsWith("buff");
            const modifiedName = isFirstWordBuff ? recipe.name : `${activeCategory} ${recipe.name.split(" ")[0]}`;

            return (
              <div
                key={recipe.id}
                onClick={() => navigate(`/menu/${recipe.id}`, { state: { recipe } })}
                className="flex flex-col items-center text-center cursor-pointer group"
              >
                {/* Product Image Wrapper */}
                <div className="w-52 h-52 md:w-60 md:h-60 mb-6 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover rounded-full drop-shadow-lg"
                  />
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-[#1F2937] mb-1 line-clamp-1">
                  {modifiedName}
                </h3>
                <p className="text-[#D97706] text-xl font-bold flex items-center gap-1">
                  <span className="font-normal text-base">रू</span> {mockPrices[index % 3]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button onClick={() => navigate('/not-found')} className="hidden md:flex items-center justify-center min-w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-400 transition-colors bg-white shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>

      {/* CTA Bottom Button */}
      <div className="flex justify-center mt-12">
        <button onClick={() => navigate('/menu')} className="flex items-center gap-2 bg-[#2D6A61] hover:bg-[#22524A] text-white font-medium py-3 px-8 rounded-full transition-colors duration-200 text-sm shadow-md">
          Explore Our Menu
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Recipies;