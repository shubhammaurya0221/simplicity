import React from "react";
import { IoSearch } from "react-icons/io5";
import { GrUserManager } from "react-icons/gr";
import { IoCartSharp } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { LuTrees } from "react-icons/lu";
import { PiFlowerTulipLight } from "react-icons/pi";
import { GiFlowerPot } from "react-icons/gi";
import DiscoverNature from "./components/DiscoverNature";
import BeautifulFurniture from "./components/BeautifulFurniture";
import Reviews from "./components/Reviews";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Animated from './components/Animated'

const Header: React.FC = () => {
  const menu = ["manufacturing", "packaging", "farms", "delivery"];

  return (
    <header className="py-4 md:py-6 bg-white">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-bold text-gray-900">
          ZenNest<span className="text-primary">.</span>
        </div>

        {/* Center Menu - Hidden on mobile, visible on md and up */}
        <nav className="hidden md:flex gap-6 md:gap-8 text-gray-500 font-medium text-sm md:text-base">
          {menu.map((m, i) => (
            <a
              key={m}
              href="#"
              className={`transition-colors duration-200 hover:text-primary ${
                i === 0 ? "text-primary" : ""
              }`}
            >
              {m}
            </a>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4 md:gap-6 text-gray-600">
          <button
            aria-label="search"
            className="hover:text-primary transition-colors"
          >
            <IoSearch size={20} />
          </button>
          <button
            aria-label="user"
            className="hover:text-primary transition-colors"
          >
            <GrUserManager size={20} />
          </button>
          <button
            aria-label="cart"
            className="relative hover:text-primary transition-colors"
          >
            <IoCartSharp size={20} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              2
            </span>
          </button>
          <div className="w-px h-6 bg-gray-300 mx-2 hidden md:block"></div>
          <button
            aria-label="menu"
            className="hover:text-primary transition-colors md:hidden"
          >
            <IoMdMenu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Text Content - Left Side */}
          <div className="w-full lg:w-2/5 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-serif">Embrace</h1>
            <div
              className="text-blue-600 text-6xl md:text-8xl lg:text-[140px] font-serif leading-none mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Simplicity
            </div>
            <p className="mt-4 text-gray-600 text-base md:text-lg max-w-md">
              Welcome To ZenNest, Where Minimalism Meets The Organic Beauty Of
              Nature. Our Handcrafted Furniture Pieces Are Designed To Bring The
              Tranquility Of The Outdoors Into Your Living Spaces.
            </p>
            <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow w-fit text-base md:text-lg">
              Buy Now
            </button>
          </div>

          {/* Product Images - Right Side */}
          <div className="w-full lg:w-3/5 flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="relative w-full max-w-md md:max-w-2xl h-64 md:h-96 flex items-center justify-center">
              {/* Lamp */}
              <div className="absolute left-0 bottom-8 md:bottom-3 mr-2">
                <img
                  src="/assets/lamp.jpg"
                  alt="Floor lamp"
                  className="w-24 md:w-32 lg:w-56 h-auto drop-shadow-xl"
                />
              </div>

              {/* Chair (center, largest) */}
              <div className="absolute z-10">
                <img
                  src="/assets/chair.jpg"
                  alt="Modern armchair"
                  className="w-40 md:w-56 lg:w-64 h-auto drop-shadow-2xl"
                />
              </div>

              {/* Plant */}
              <div className="absolute right-0 bottom-8 md:bottom-10 ml-2">
                <img
                  src="/assets/plant.jpg"
                  alt="Decorative plant"
                  className="w-20 md:w-32 lg:w-48 h-auto drop-shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs: React.FC = () => {
  const features = [
    { icon: <LuTrees size={48} />, title: "Nature's Influence" },
    { icon: <PiFlowerTulipLight size={48} />, title: "Sustainable Materials" },
    { icon: <GiFlowerPot size={48} />, title: "Expert Crafting" },
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-gray-900 mb-12 md:mb-16">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center"
            >
              <div className="text-5xl md:text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VideoSection: React.FC = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-8 md:gap-12">
        <div className="flex justify-center lg:justify-end w-full">
          <div className="relative w-full max-w-md md:max-w-2xl h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/assets/bedroom.jpg"
              alt="Modern bedroom showcase"
              className="w-full h-full object-cover"
            />
            <button
              aria-label="Play video"
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 md:p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-105"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-l-[10px] md:border-l-[12px] border-l-white border-y-[8px] md:border-y-[10px] border-y-transparent"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Animated className="animate-fade-up">
          <Hero />
        </Animated>

        <div className="flex flex-col lg:flex-row">
          <Animated className="animate-fade-up lg:animate-slide-left">
            <WhyChooseUs />
          </Animated>
          <Animated className="animate-zoom-in lg:animate-fade-up">
            <VideoSection />
          </Animated>
        </div>

        <Animated className="animate-fade-up">
          <DiscoverNature />
        </Animated>

        <Animated className="animate-zoom-in">
          <BeautifulFurniture />
        </Animated>

        <Animated className="animate-fade-up">
          <Reviews />
        </Animated>

        <Animated className="animate-fade-up">
          <Newsletter />
        </Animated>

        <Footer />
      </main>
    </div>
  );
};

export default App;
