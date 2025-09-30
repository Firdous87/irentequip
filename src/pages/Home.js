import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${searchQuery}`);
  };

  return (
    <div className="font-sans">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="IRentEquip Logo"
              className="w-10 h-10 mr-2 rounded"
            />
            <h1 className="text-2xl font-bold">
              IRent<span className="text-blue-600">Equip</span>
            </h1>
          </div>
          <nav>
            <ul className="flex space-x-6">
              {["Home", "How It Works", "Equipment", "Vendors", "Industries", "About Us"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-700 font-medium hover:text-blue-600 transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>
          <div className="flex space-x-4">
            <Link
             to="/signup"
             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
            Signup
            </Link>

            <Link
             to="/login"
             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
            Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        className="bg-cover bg-center text-white py-32 text-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')",
        }}
      >
        <h2 className="text-4xl font-bold mb-4">Rent Industrial Equipment On-Demand</h2>
        <p className="max-w-2xl mx-auto mb-6">
          Connect SMEs with idle machinery from vendors. Reduce costs, increase utilization, and accelerate manufacturing projects.
        </p>
        <div className="flex justify-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Describe your project or search for equipment..."
            className="p-3 rounded-l w-96 focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 px-6 rounded-r hover:bg-blue-700 transition"
          >
            Find Equipment
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Intelligent Features</h2>
          <p className="text-gray-600 mb-12">
            Our platform uses AI-powered technology to simplify the equipment rental process for everyone.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: "⚙️", title: "Intelligent Matchmaking", desc: "Our algorithm connects your project needs to the perfect idle equipment nearby." },
              { icon: "📈", title: "Dynamic Pricing", desc: "Get the best rates with pricing that adjusts based on real-time demand and availability." },
              { icon: "🔒", title: "Verified Vendors", desc: "Rent with confidence from a network of trusted and quality-checked industrial vendors." },
              { icon: "🚚", title: "Logistics Support", desc: "We handle the transportation, ensuring your equipment arrives on-site on time." },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-8 rounded shadow hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 mb-12">Getting the equipment you need is as easy as 1-2-3.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: 1, title: "Search & Select", desc: "Use our powerful search to find the right equipment for your project." },
              { number: 2, title: "Book & Pay", desc: "Confirm your rental dates and complete the payment securely online." },
              { number: 3, title: "Receive & Use", desc: "The vendor delivers the equipment to your site. Get to work!" },
            ].map((step) => (
              <div key={step.title} className="p-6 bg-white rounded shadow">
                <div className="bg-blue-600 text-white w-12 h-12 flex items-center justify-center rounded-full mb-4 text-lg font-bold">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Join IRentEquip?</h2>
        <p className="max-w-2xl mx-auto mb-8">
          Whether you're looking to rent for your next project or list your idle machinery, we have a plan for you.
        </p>
        <div className="space-x-4">
          <a
            href="/vendor_registration"
            className="px-6 py-3 bg-white text-blue-600 rounded font-bold hover:bg-gray-100 transition"
          >
            Become a Vendor
          </a>
          <a
            href="/user_registration"
            className="px-6 py-3 bg-white text-blue-600 rounded font-bold hover:bg-gray-100 transition"
          >
            Start Renting
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-10">
        <div className="container mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">IRentEquip</h3>
            <p>Connecting SMEs with industrial equipment vendors through intelligent matchmaking and dynamic pricing.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul>
              {["Home", "How It Works", "Equipment Catalog", "Vendor Registration", "Pricing"].map(link => (
                <li key={link}><a href="#" className="hover:underline">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Resources</h3>
            <ul>
              {["Blog", "Case Studies", "FAQ", "Support", "Contact Us"].map(link => (
                <li key={link}><a href="#" className="hover:underline">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <p>Email: info@irentequip.com</p>
            <p>Phone: +1 (555) 123-4567</p>
            <p>Address: 123 Industry Park, Manufacturing City</p>
          </div>
        </div>
        <div className="text-center mt-8 text-gray-400">
          &copy; 2025 IRentEquip. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
