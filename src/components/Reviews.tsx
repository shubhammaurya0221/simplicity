import React from 'react'

type Review = {
  id: number
  name: string
  avatar: string
  rating: number
  text: string
}

const reviews: Review[] = [
  { id: 1, name: 'Robin Ayala Doe', avatar: '/assets/room1.jpg', rating: 5, text: "I've found the JOY of creating a beautiful home. The pieces from ZenNest transformed my living space." },
  { id: 2, name: 'John De marli', avatar: '/assets/room2.jpg', rating: 5, text: "Any individuals have eaten in this kitchen and have proceeded to lead typical, solid lives." },
  { id: 3, name: 'Rowhan Smith', avatar: '/assets/room3.webp', rating: 5, text: "You don't need to cook extravagant or impressive meals — great design speaks for itself." }
]

const Star: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-400">
    <path d="M12 .587l3.668 7.431L23.4 9.753l-5.6 5.459L18.834 24 12 19.897 5.166 24l.999-8.788L.565 9.753l7.732-1.735L12 .587z" />
  </svg>
)

const Reviews: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-heading flex justify-center text-3xl md:text-4xl lg:text-5xl font-serif mb-20">What our clients says</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="flex justify-center -mt-12 mb-4">
                <img src={r.avatar} alt={r.name} className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md" />
              </div>
              <div className="flex justify-center gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <h4 className="font-semibold mb-2">{r.name}</h4>
              <p className="text-sm text-secondary/70">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
