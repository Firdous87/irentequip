import React, { useState } from "react";

const SignUp = () => {
  const [activeTab, setActiveTab] = useState("sme");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">
              IRent<span className="text-blue-600">Equip</span>
            </h1>
          </div>
          <nav>
            <ul className="flex space-x-6">
              {["Home", "How It Works", "Equipment", "Vendors", "Industries", "About Us"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-700 font-medium hover:text-blue-600">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </header>

      {/* Tabs */}
      <section className="container mx-auto p-6">
        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setActiveTab("sme")}
            className={`px-4 py-2 font-semibold rounded ${
              activeTab === "sme" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            SME Registration
          </button>
          <button
            onClick={() => setActiveTab("vendor")}
            className={`px-4 py-2 font-semibold rounded ${
              activeTab === "vendor" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            Vendor Registration
          </button>
        </div>

        {/* SME Registration Form */}
        {activeTab === "sme" && (
          <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">SME Registration</h2>
            <form className="space-y-4">
              <div className="flex gap-4">
                <input type="text" placeholder="Full Name" className="flex-1 p-2 border rounded" required />
                <input type="email" placeholder="Email Address" className="flex-1 p-2 border rounded" required />
              </div>
              <div className="flex gap-4">
                <input type="text" placeholder="Company Name" className="flex-1 p-2 border rounded" required />
                <input type="tel" placeholder="Phone Number" className="flex-1 p-2 border rounded" required />
              </div>
              <div>
                <label>Industry</label>
                <select className="w-full p-2 border rounded" required>
                  <option value="">Select your industry</option>
                  <option value="automotive">Automotive Parts</option>
                  <option value="aerospace">Aerospace</option>
                  <option value="consumer-goods">Consumer Goods</option>
                  <option value="steel-metal">Steel & Metal</option>
                  <option value="medical">Medical Devices</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="flex gap-4">
                <input type="password" placeholder="Password" className="flex-1 p-2 border rounded" required />
                <input type="password" placeholder="Confirm Password" className="flex-1 p-2 border rounded" required />
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="sme-terms" className="mr-2" required />
                <label htmlFor="sme-terms">
                  I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                </label>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
                Create SME Account
              </button>
            </form>
          </div>
        )}

        {/* Vendor Registration Form */}
        {activeTab === "vendor" && (
          <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Vendor Registration</h2>
            <form className="space-y-4">
              <div className="flex gap-4">
                <input type="text" placeholder="Full Name" className="flex-1 p-2 border rounded" required />
                <input type="email" placeholder="Email Address" className="flex-1 p-2 border rounded" required />
              </div>
              <div className="flex gap-4">
                <input type="text" placeholder="Company Name" className="flex-1 p-2 border rounded" required />
                <input type="tel" placeholder="Phone Number" className="flex-1 p-2 border rounded" required />
              </div>
              <div className="flex gap-4">
                <input type="text" placeholder="Business Registration Number" className="flex-1 p-2 border rounded" required />
                <input type="text" placeholder="Operating Region" className="flex-1 p-2 border rounded" required />
              </div>
              <div>
                <label>Types of Machines</label>
                <select multiple className="w-full p-2 border rounded" required>
                  <option value="3d-printing">3D Printing</option>
                  <option value="cnc-machining">CNC Machining</option>
                  <option value="milling">Milling</option>
                  <option value="laser-cutting">Laser Cutting</option>
                  <option value="welding">Welding</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="flex gap-4">
                <input type="password" placeholder="Password" className="flex-1 p-2 border rounded" required />
                <input type="password" placeholder="Confirm Password" className="flex-1 p-2 border rounded" required />
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="vendor-terms" className="mr-2" required />
                <label htmlFor="vendor-terms">
                  I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                </label>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
                Create Vendor Account
              </button>
            </form>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 p-6 mt-10">
        <div className="container mx-auto text-center">
          <p>&copy; 2025 IRentEquip. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default SignUp;


