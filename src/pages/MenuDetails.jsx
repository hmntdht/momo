import React from "react";
import Footer from "../components/Footer";
import { useLocation, Link } from "react-router"; // Added Link for a back button
import { useContext } from "react";
import { CartContext } from "../context/CartContextProvider";

const MenuDetails = () => {
  const location = useLocation();
  const recipe = location.state?.recipe;

  const { state, dispatch } = useContext(CartContext);

  // Fallback in case someone navigates directly to this page without state
  if (!recipe) {
    return (
      <div className="flex flex-col min-h-screen justify-between bg-gray-50">
        <div className="flex-grow flex flex-col items-center justify-center p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            No Recipe Found
          </h2>
          <p className="text-gray-600 mb-4">
            Please select a recipe from the menu.
          </p>
          <Link
            to="/"
            className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
          >
            Go to Menu
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Main Content Container */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to={-1}
          className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-orange-500 mb-6 transition"
        >
          ← Back to Menu
        </Link>

        {/* Recipe Card Grid */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="relative h-64 md:h-full min-h-[300px]">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full shadow">
              {recipe.cuisine}
            </span>
          </div>

          {/* Details Section */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {recipe.mealType?.join(", ")}
                </span>
                <div className="flex items-center text-amber-500 text-sm font-semibold">
                  ★{" "}
                  <span className="text-gray-700 ml-1">
                    {recipe.rating} ({recipe.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
                {recipe.name}
              </h1>

              {/* Quick Info Badges */}
              <div className="grid grid-cols-3 gap-2 text-center bg-gray-50 rounded-xl p-3 mb-6">
                <div>
                  <p className="text-xs text-gray-500">Prep Time</p>
                  <p className="text-sm font-bold text-gray-800">
                    {recipe.prepTimeMinutes} mins
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Cook Time</p>
                  <p className="text-sm font-bold text-gray-800">
                    {recipe.cookTimeMinutes} mins
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Difficulty</p>
                  <p className="text-sm font-bold text-orange-600 capitalize">
                    {recipe.difficulty}
                  </p>
                </div>
              </div>

              {/* Ingredients List */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  Ingredients
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm">
                  {recipe.ingredients?.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>

              {/* Instructions List */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  Instructions
                </h3>
                <ol className="list-decimal pl-5 space-y-2 text-gray-600 text-sm">
                  {recipe.instructions?.map((step, index) => (
                    <li key={index} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Bottom Pricing / Calorie section */}
            <div className="border-t pt-4 mt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 uppercase font-semibold">
                  Energy
                </p>
                <p className="text-sm font-medium text-gray-600">
                  {recipe.caloriesPerServing} Calories / serving
                </p>
              </div>
              <div className="text-right flex flex-col items-end space-y-2">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">
                    Price
                  </p>
                  <p className="text-2xl font-black text-gray-900">
                    Rs. {recipe.cookTimeMinutes * recipe.prepTimeMinutes}
                  </p>
                </div>

                <button
                  onClick={() => {
                    dispatch({ type: "ADD_TO_CART", payload: recipe });
                  }}
                  className="bg-[#D95103] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#b84202] transition-all active:scale-95 shadow-md hover:shadow-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MenuDetails;
