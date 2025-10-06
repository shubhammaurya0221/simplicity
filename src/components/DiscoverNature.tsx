import React, { useState } from "react";

type Product = {
  id: number;
  img: string;
  name: string;
  description: string;
  price: string;
};

const products: Product[] = [
  {
    id: 1,
    img: "/assets/room1.jpg",
    name: "Minimal Armchair",
    description: "Ut enim ad minim veniam, quis nostrud exercitation.",
    price: "$6.40",
  },
  {
    id: 2,
    img: "/assets/room2.jpg",
    name: "Minimal Armchair",
    description: "Ut enim ad minim veniam, quis nostrud exercitation.",
    price: "$6.40",
  },
  {
    id: 3,
    img: "/assets/room4.jpg",
    name: "Minimal Armchair",
    description: "Ut enim ad minim veniam, quis nostrud exercitation.",
    price: "$6.40",
  },
];

const Star: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path d="M12 .587l3.668 7.431L23.4 9.753l-5.6 5.459L18.834 24 12 19.897 5.166 24l.999-8.788L.565 9.753l7.732-1.735L12 .587z" />
  </svg>
);

const DiscoverNature: React.FC = () => {
  const [active, setActive] = useState<string>("Popular");

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative text-center mb-8">
          {/* Decorative corner icons */}
          <img
            src="/assets/chair.jpg"
            alt="decor"
            className="hidden md:block absolute -left-6 -top-6 w-20 opacity-80"
          />
          <img
            src="/assets/plant.jpg"
            alt="decor"
            className="hidden md:block absolute -right-6 -top-6 w-20 opacity-80"
          />

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
            Discover Nature Inspired Furniture
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-sm md:text-base text-secondary/80">
            Our Nature-inspired Furniture Collection Is A Celebration Of
            Minimalist Design And The Timeless Allure Of The Great Outdoors.
            Immerse Yourself In A World Where Form Meets Function, And Every
            Piece Tells A Story Of Organic Harmony.
          </p>
        </div>

        {/* Tab bar */}
        <div className="mb-8">
          <div className="flex items-center gap-4 bg-white border rounded-lg p-2">
            {["Popular", "Chairs", "Sofas", "See All"].map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-4 py-2 text-sm rounded-md transition-colors duration-150 ${
                  active === t
                    ? "bg-primary text-black shadow bg-gray-200"
                    : "text-secondary/70 hover:bg-gray-50"
                }`}
                aria-pressed={active === t}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {products.map((p) => (
            <article
              key={p.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="h-56 bg-gray-50 flex items-center justify-center ">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-40 h-40 object-cover w-full h-full rounded"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>
                  <div className="text-xs text-secondary/70">5.5</div>
                </div>
                <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                <p className="text-sm text-secondary/70 mb-3">
                  {p.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-base font-bold">{p.price}</div>
                  <button className="text-secondary/60 hover:text-primary">
                    →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Feature split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="w-full h-3/4 rounded-xl overflow-hidden shadow-md relative">
            <img
              src="/assets/room4.jpg"
              alt="room"
              className="w-full h-full object-cover block"
            />
            {/* Decorative circular icon overlapping bottom center */}
            <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-0">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-full shadow-lg flex items-center justify-center border">
                <img
                  src="/assets/chair.jpg"
                  alt="icon"
                  className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-full"
                />
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-heading font-serif">
              Redefining Spaces with Simplicity and Sustainability
            </h3>
            <p className="mt-4 text-secondary/80">
              At ZenNest, we believe that furniture is more than just pieces;
              it's an expression of lifestyle, a statement of simplicity, and a
              commitment to sustainability. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua.
            </p>
            {/* Stats row */}
            <div className="mb-8 mt-10">
              <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900">
                    42+
                  </div>
                  <div className="text-sm text-secondary/70">Sed viviendo</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900">
                    730
                  </div>
                  <div className="text-sm text-secondary/70">Molestiae</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900">
                    99%
                  </div>
                  <div className="text-sm text-secondary/70">Constituto</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverNature;
