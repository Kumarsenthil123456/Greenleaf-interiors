import React from "react";

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <nav className="fixed w-full bg-gradient-to-r from-blue-800 to-blue-900 shadow z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-white">GreenLeaf</h1>
          <div className="space-x-6">
            <a href="#home" className="hover:text-orange-400">Home</a>
            <a href="#about" className="hover:text-orange-400">About</a>
            <a href="#services" className="hover:text-orange-400">Services</a>
            <a href="#contact" className="hover:text-orange-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1505691938895-1758d7feb511')] bg-cover bg-center">
        <div className="bg-cream/40 backdrop-blur-md p-10 rounded-lg text-center animate-fadeIn">
          <h2 className="text-4xl md:text-6xl font-bold text-blue-900 mb-4 animate-fadeIn delay-200">Design Your Dream Space</h2>
          <p className="text-gray-700 mb-6 animate-fadeIn delay-400">Premium interior design services tailored to your style.</p>
          <a href="#contact" className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow-lg hover:bg-orange-600 transition animate-fadeIn delay-600">
            Get Started
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-blue-800 mb-4 animate-fadeIn">About Us</h3>
          <p className="max-w-2xl mx-auto text-gray-700 animate-fadeIn delay-200">
            At GreenLeaf Interiors, we craft beautiful and functional spaces that reflect your personality.
            Our team blends creativity with expertise to deliver stunning results every time.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-blue-800 mb-8 animate-fadeIn">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Living Room Design", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
              { title: "Kitchen Remodeling", img: "https://images.unsplash.com/photo-1556912173-3b13c3e2b5f3" },
              { title: "Bedroom Makeover", img: "https://images.unsplash.com/photo-1616594039964-5d66f7d05d66" }
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2 animate-zoomIn" style={{ animationDelay: `${i * 200}ms` }}>
                <img src={service.img} alt={service.title} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2 text-blue-900">{service.title}</h4>
                  <p className="text-gray-700">Transform your space with our professional design touch.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 bg-gray-200">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-blue-800 text-center mb-8 animate-fadeIn">Contact Us</h3>
          <form className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg space-y-4 animate-fadeIn delay-200">
            <input type="text" placeholder="Your Name" className="w-full border-gray-300 rounded-lg" />
            <input type="email" placeholder="Your Email" className="w-full border-gray-300 rounded-lg" />
            <textarea rows="4" placeholder="Your Message" className="w-full border-gray-300 rounded-lg"></textarea>
            <button type="submit" className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-800 to-blue-900 text-white text-center py-4">
        © 2025 GreenLeaf Interiors. All rights reserved.
      </footer>

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn { animation: fadeIn 0.8s ease forwards; }
          .animate-zoomIn { animation: fadeIn 0.8s ease forwards; }
          .delay-200 { animation-delay: 0.2s; }
          .delay-400 { animation-delay: 0.4s; }
          .delay-600 { animation-delay: 0.6s; }
        `}
      </style>
    </div>
  );
}
