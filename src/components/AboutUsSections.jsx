import React from "react";
import { useNavigate } from "react-router";
import cheff from "../assets/cheff.jpg";
import firstperson from "../assets/firstperson.jpg";
import girlholdingspoon from "../assets/girlholdingspoon.png";
import headcheff from "../assets/headcheff.jpg";
import assistent1 from "../assets/assistent1.jpg";
import assistent2 from "../assets/assistent2.jpg";
import ceo from "../assets/ceo.jpg";
import thirdperson from "../assets/thirdperson.jpg";
import secondperson from "../assets/secondperson.jpg";
import momo1 from "../assets/momo1.png";
import momo2 from "../assets/momo2.png";
import momo3 from "../assets/momo3.png";

const AboutUsSections = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-800 font-sans antialiased">
      {/* 1. Hero / Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="font-serif italic text-teal-600 text-3xl block mb-4">
            About Us
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
            We Pride Ourselves On
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            Our authentic <span className="text-orange-500">momo recipes</span>{" "}
            passed down through generations
          </h2>
        </div>
        <div className="flex justify-center md:justify-end relative">
          <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 ">
            <img
              src={girlholdingspoon}
              alt="Our Chef"
            
            />
          </div>
        </div>
      </section>

      {/* 2. Process / Video Banner Section */}
      <section className="relative h-[400px] bg-gray-900 flex items-center justify-center overflow-hidden">
        <img
          src={cheff}
          alt="Making process"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Process behind the making
          </h2>
          <p className="text-gray-200 text-sm md:text-base mb-6">
            See how we make momos that you like from only the best ingredients.
          </p>
          <button onClick={() => navigate('/not-found')} className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 px-6 rounded-full transition text-sm">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch the Video
          </button>
        </div>
      </section>

      {/* 3. Alternating Features Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 space-y-24">
        {/* Feature 1: Left Text, Right Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our momos are{" "}
              <span className="text-orange-500">made with love</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac
              adipiscing. Leo odio tincidunt ipsum magna lacus viverra
              tincidunt. Viverra aliquet sollicitudin eget dapibus. Vestibulum
              velit viverra gravida consectetur sed facilisis ut morbi.
            </p>
          </div>
          <div className="relative">
            <img
              src={firstperson}
              alt="Made with love"
              className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md"
            />
            <img
              src={momo1}
              alt="Momo plate mini"
              className="absolute -bottom-6 -left-6 w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hidden sm:block"
            />
          </div>
        </div>

        {/* Feature 2: Right Text, Left Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="md:order-last">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Taste the difference with{" "}
              <span className="text-orange-500">our handcrafted momos</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac
              adipiscing. Leo odio tincidunt ipsum magna lacus viverra
              tincidunt. Viverra aliquet sollicitudin eget dapibus. Vestibulum
              velit viverra gravida consectetur sed facilisis ut morbi.
            </p>
          </div>
          <div className="relative md:order-first">
            <img
              src={secondperson}
              alt="Handcrafted momos"
              className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md"
            />
            <img
              src={momo2}
              alt="Fried momo plate mini"
              className="absolute -bottom-6 -right-6 w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hidden sm:block"
            />
          </div>
        </div>

        {/* Feature 3: Left Text, Right Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our momos are the perfect{" "}
              <span className="text-orange-500">blend of tradition</span> and{" "}
              <span className="text-orange-500">innovation</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac
              adipiscing. Leo odio tincidunt ipsum magna lacus viverra
              tincidunt. Viverra aliquet sollicitudin eget dapibus. Vestibulum
              velit viverra gravida consectetur sed facilisis ut morbi.
            </p>
          </div>
          <div className="relative">
            <img
              src={thirdperson}
              alt="Tradition and innovation"
              className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md"
            />
            <img
              src={momo3}
              alt="Momo plate mini 3"
              className="absolute -bottom-6 -left-6 w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hidden sm:block"
            />
          </div>
        </div>
      </section>

      {/* 4. Testimonial / CEO Quote Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[400px]">
        <div className="bg-neutral-900 text-white p-8 md:p-16 flex flex-col justify-center relative">
          <span className="text-6xl font-serif text-teal-500 opacity-30 absolute top-8 left-8">
            “
          </span>
          <div className="relative z-10 max-w-md">
            <p className="text-gray-300 italic mb-8 leading-relaxed text-sm md:text-base">
              Momo is not just about sustenance, it's about bringing people
              together and creating memories. At our restaurant, we strive to
              create a warm and inviting atmosphere where our guests can enjoy
              delicious momo, great company, and unforgettable experiences.
            </p>
            <h4 className="text-lg font-bold tracking-wide">
              Marcus Schleifer
            </h4>
            <span className="text-xs uppercase tracking-widest text-teal-500 font-semibold">
              CEO
            </span>

            {/* Slider Dots */}
            <div className="flex gap-2 mt-8">
              <span className="w-2 h-2 rounded-full bg-white opacity-40 cursor-pointer"></span>
              <span className="w-2 h-2 rounded-full bg-white cursor-pointer"></span>
            </div>
          </div>
        </div>
        <div className="h-64 md:h-auto">
          <img
            src={ceo}
            alt="Marcus Schleifer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 5. Meet The Team Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Meet The <span className="text-orange-500">Team</span>
        </h2>
        <p className="text-teal-600 text-sm font-semibold mb-12">
          Our talented team members who delivers only the best results
        </p>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {/* Team Member 1 */}
          <div className="relative group overflow-hidden rounded-lg shadow-lg aspect-[3/4]">
            <img
              src={headcheff}
              alt="Head Chef"
              className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <h4 className="text-white font-bold text-lg">Head Chef</h4>
            </div>
          </div>
          {/* Team Member 2 */}
          <div className="relative group overflow-hidden rounded-lg shadow-lg aspect-[3/4]">
            <img
              src={assistent1}
              alt="Assistant Chef"
              className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <h4 className="text-white font-bold text-lg">Assistant Chef</h4>
            </div>
          </div>
          {/* Team Member 3 */}
          <div className="relative group overflow-hidden rounded-lg shadow-lg aspect-[3/4]">
            <img
              src={assistent2}
              alt="Assistant Chef"
              className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <h4 className="text-white font-bold text-lg">Assistant Chef</h4>
            </div>
          </div>
        </div>

        {/* Carousel Pagination Control */}
        <div className="flex justify-between items-center max-w-xs mx-auto text-xs text-gray-400 font-bold mt-6">
          <span>
            01 <span className="text-gray-300">/ 03</span>
          </span>
          <div className="flex gap-3">
            <button onClick={() => navigate('/not-found')} className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-orange-500 hover:text-orange-500 transition">
              ‹
            </button>
            <button onClick={() => navigate('/not-found')} className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-orange-500 hover:text-orange-500 transition">
              ›
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsSections;
