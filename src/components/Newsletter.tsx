import React from "react";

const Newsletter: React.FC = () => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 text-left">
          <h1 className="text-blue-600 text-4xl md:text-4xl font-serif">Our</h1>
          <div
            className="text-blue-600 text-6xl md:text-8xl lg:text-[140px] font-serif leading-none mt-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Newletter
          </div>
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
        <div className="md:w-1/2 text-left">
          <div className="w-full h-12 bg-gray-50 p-1 rounded-lg shadow-md flex items-center gap-2">
            <img
              src="/assets/chair.jpg"
              alt="chair"
              className="w-10 h-10 object-cover rounded"
            />
            <input
              type="email"
              placeholder="Enter Email Address"
              className="flex-1 border border-gray-300 rounded-l px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button className="bg-blue-500 text-white px-5 py-2 rounded-r hover:bg-blue-600 transition">
              →
            </button>
          </div>

          <p className="text-gray-600 text-sm mt-4 max-w-md">
            Subscribe to our newsletter for the latest updates on new arrivals,
            exclusive offers, and interior design tips. Join our community of
            nature-inspired living enthusiasts today!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
