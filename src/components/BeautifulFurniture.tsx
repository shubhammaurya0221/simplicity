import React from 'react'

const BeautifulFurniture: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-serif mb-8">Beautiful Furniture. Increased Interior Beauty.</h2>

        <div className="relative rounded-xl overflow-hidden shadow-xl">
          <img src="/assets/livingRoom.avif" alt="living room" className="w-full h-72 md:h-96 object-cover" />
          <button aria-label="play video" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-lg">
            <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-[10px] border-l-white border-y-[6px] border-y-transparent ml-1"></div>
            </div>
          </button>
        </div>

        <div className="mt-6 bg-white p-6 md:p-8 rounded-b-xl shadow-md">
          <p className="text-sm md:text-base text-secondary/80 max-w-4xl mx-auto">As part of our commitment to exclusivity and sustainability, the LuxaryVit is a limited edition piece. Each purchase is a unique investment in both style and environmental responsibility.</p>
        </div>
      </div>
    </section>
  )
}

export default BeautifulFurniture
