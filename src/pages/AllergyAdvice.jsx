import React from 'react'
import Footer from '../components/Footer'
import cheffImage from '../assets/kindpng.png'
import Advice from '../components/AllergyAdvice'

const AllergyAdvice = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans overflow-x-hidden relative">
      
      {/* --- HERO SECTION --- */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        <div className="max-w-xl space-y-4">
          <span className="font-serif italic text-3xl text-teal-600 block">Allergy Advices</span>
          <span className="text-xs tracking-widest text-gray-400 uppercase font-bold block">At Our Restaurant</span>
          <h1 className="text-xl md:text-2xl font-bold leading-relaxed text-slate-800">
            We use only the freshest and highest quality ingredients in all our dishes,{' '}
            <span className="text-orange-600">and offer transparency in our ingredient labeling.</span>
          </h1>
        </div>
        
        <div className="relative flex-shrink-0">
          {/* Background decorative elements */}
          <div className="absolute -top-4 -left-4 text-gray-200 opacity-60 grid grid-cols-5 gap-2 w-20 h-20">
            {[...Array(25)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
            ))}
          </div>
          {/* Chef Image Frame */}
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-teal-700 border-8 border-white shadow-xl relative z-10">
            <img 
              src={cheffImage} 
              alt="Our Chef" 
              className="w-full h-full object-cover object-top scale-110 translate-y-2"
            />
          </div>
        </div>
      </section>

      {/* --- INGREDIENTS SECTION --- */}
      <section className="relative max-w-4xl mx-auto px-4 pb-24">
        
        {/* Section Title Divider */}
        <div className="flex items-center justify-center gap-4 my-12">
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-teal-600"></div>
          <h2 className="font-serif text-2xl font-black text-slate-800 tracking-wide flex items-center gap-1">
            Ingredient's <span className="text-orange-600 font-extrabold">Used</span>
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-teal-600"></div>
        </div>

        {/* Abstract Background Blob Shapes mimicking the image */}
        <div className="absolute top-12 left-4 w-48 h-48 bg-teal-700/10 rounded-full blur-2xl -z-10 pointer-events-none"></div>
        <div className="absolute bottom-10 right-4 w-64 h-64 bg-teal-700/15 rounded-br-[80px] rounded-tl-[100px] -z-10 pointer-events-none"></div>

        {/* Cards Stack Container */}
        <div className="space-y-8 max-w-2xl mx-auto relative z-10">
          
          {/* Card 1: For the Dough */}
          <div className="bg-white border-2 border-teal-700 rounded-2xl p-6 md:p-8 shadow-md">
            <h3 className="font-bold text-slate-800 text-lg mb-4">For the Dough</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-sm text-gray-600 border-b border-gray-100 pb-2">
                <span className="w-2 h-2 rounded-full border border-orange-500 mr-3 flex-shrink-0"></span>
                120 gms refined flour
              </li>
              <li className="flex items-center text-sm text-gray-600 border-b border-gray-100 pb-2">
                <span className="w-2 h-2 rounded-full border border-orange-500 mr-3 flex-shrink-0"></span>
                1/4 tsp baking powder
              </li>
              <li className="flex items-center text-sm text-gray-600 pb-1">
                <span className="w-2 h-2 rounded-full border border-orange-500 mr-3 flex-shrink-0"></span>
                1/2 tsp salt water (for kneading)
              </li>
            </ul>
          </div>

          {/* Card 2: For the Chicken Filling */}
          <div className="bg-white border-2 border-teal-700 rounded-2xl p-6 md:p-8 shadow-md">
            <h3 className="font-bold text-slate-800 text-lg mb-4">For the Chicken Filling:</h3>
            <ul className="space-y-3">
              {[
                "1 cup chicken (minced)",
                "1/2 cup onions, finely chopped",
                "1/4 tsp black pepper powder",
                "1 tbsp oil",
                "1/2 tsp garlic paste",
                "1/2 tsp soya sauce",
                "Salt",
                "1/4 tsp vinegar"
              ].map((item, idx, arr) => (
                <li key={idx} className={`flex items-center text-sm text-gray-600 ${idx !== arr.length - 1 ? 'border-b border-gray-100 pb-2' : 'pb-1'}`}>
                  <span className="w-2 h-2 rounded-full border border-orange-500 mr-3 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: For the Vegetarian Filling */}
          <div className="bg-white border-2 border-teal-700 rounded-2xl p-6 md:p-8 shadow-md">
            <h3 className="font-bold text-slate-800 text-lg mb-4">For the Vegetarian Filling:</h3>
            <ul className="space-y-3">
              {[
                "1 cup cabbage and carrots, grated",
                "2 tbsp onions, finely chopped",
                "1/2 tsp garlic, finely chopped",
                "1 tbsp oil",
                "1/4 tsp vinegar",
                "1/2 tsp soya sauce",
                "to taste salt",
                "to taste pepper",
                "1 tbsp cornflour"
              ].map((item, idx, arr) => (
                <li key={idx} className={`flex items-center text-sm text-gray-600 ${idx !== arr.length - 1 ? 'border-b border-gray-100 pb-2' : 'pb-1'}`}>
                  <span className="w-2 h-2 rounded-full border border-orange-500 mr-3 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 4: For Chilli Sauce */}
          <div className="bg-white border-2 border-teal-700 rounded-2xl p-6 md:p-8 shadow-md">
            <h3 className="font-bold text-slate-800 text-lg mb-4">For Chilli Sauce:</h3>
            <ul className="space-y-3">
              {[
                "25 gram garlic, peeled",
                "6 gms whole red chillies",
                "3 tbsp vinegar",
                "3 tbsp vinegar",
                "1 tbsp oil",
                "to taste salt",
                "to taste salt",
                "to taste sugar"
              ].map((item, idx, arr) => (
                <li key={idx} className={`flex items-center text-sm text-gray-600 ${idx !== arr.length - 1 ? 'border-b border-gray-100 pb-2' : 'pb-1'}`}>
                  <span className="w-2 h-2 rounded-full border border-orange-500 mr-3 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
      <Advice />

      <Footer />
    </div>
  )
}

export default AllergyAdvice