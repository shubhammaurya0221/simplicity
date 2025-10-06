import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-secondary/80">
        <div>
          <div className="text-xl font-bold">ZenNest</div>
          <p className="mt-2">IQ organic solutions is pioneer to be Pakistan no.1 organic product brand</p>
          <div className="flex items-center gap-3 mt-3">
            <a href="#" className="w-6 h-6 bg-gray-200 rounded-full"></a>
            <a href="#" className="w-6 h-6 bg-gray-200 rounded-full"></a>
            <a href="#" className="w-6 h-6 bg-gray-200 rounded-full"></a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">About</h4>
          <ul className="space-y-2">
            <li>Partnership</li>
            <li>Terms of Use</li>
            <li>Privacy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Product</h4>
          <ul className="space-y-2">
            <li>About</li>
            <li>Features</li>
            <li>Support</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p>+1 555-444-5965</p>
          <p>Los Angeles, CA</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
