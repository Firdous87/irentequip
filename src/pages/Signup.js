import React, { useState } from "react";

const SignUp = () => {
  const [activeTab, setActiveTab] = useState("sme"); // "sme" or "vendor"

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState(""); // SME only
  const [businessRegNumber, setBusinessRegNumber] = useState(""); // Vendor only
  const [operatingRegion, setOperatingRegion] = useState(""); // Vendor only
  const [machines, setMachines] = useState([]); // Vendor only (multiple select)
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    // Prepare user data depending on role
    const userData =
      activeTab === "sme"
        ? { name, email, companyName, phone, industry, password, role: "sme" }
        : {
            name,
            email,
            companyName,
            phone,
            businessRegNumber,
            operatingRegion,
            machineTypes: machines,
            password,
            role: "vendor",
          };

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const result = await res.json();
      if (res.ok) {
        alert("✅ Registration successful!");
        // Reset form
        setName("");
        setEmail("");
        setCompanyName("");
        setPhone("");
        setIndustry("");
        setBusinessRegNumber("");
        setOperatingRegion("");
        setMachines([]);
        setPassword("");
        setConfirmPassword("");
      } else {
        alert("❌ " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">
            IRent<span className="text-blue-600">Equip</span>
          </h1>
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

        {/* Form */}
        <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">
            {activeTab === "sme" ? "SME Registration" : "Vendor Registration"}
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="flex-1 p-2 border rounded"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 p-2 border rounded"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Company Name"
                className="flex-1 p-2 border rounded"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="flex-1 p-2 border rounded"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {activeTab === "sme" ? (
              <div>
                <label>Industry</label>
                <select
                  className="w-full p-2 border rounded"
                  required
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  <option value="">Select your industry</option>
                  <option value="automotive">Automotive Parts</option>
                  <option value="aerospace">Aerospace</option>
                  <option value="consumer-goods">Consumer Goods</option>
                  <option value="steel-metal">Steel & Metal</option>
                  <option value="medical">Medical Devices</option>
                  <option value="other">Other</option>
                </select>
              </div>
            ) : (
              <>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Business Registration Number"
                    className="flex-1 p-2 border rounded"
                    required
                    value={businessRegNumber}
                    onChange={(e) => setBusinessRegNumber(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Operating Region"
                    className="flex-1 p-2 border rounded"
                    required
                    value={operatingRegion}
                    onChange={(e) => setOperatingRegion(e.target.value)}
                  />
                </div>
                <div>
                  <label>Types of Machines</label>
                  <select
                    multiple
                    className="w-full p-2 border rounded"
                    required
                    value={machines}
                    onChange={(e) =>
                      setMachines(Array.from(e.target.selectedOptions, (option) => option.value))
                    }
                  >
                    <option value="3d-printing">3D Printing</option>
                    <option value="cnc-machining">CNC Machining</option>
                    <option value="milling">Milling</option>
                    <option value="laser-cutting">Laser Cutting</option>
                    <option value="welding">Welding</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </>
            )}

            <div className="flex gap-4">
              <input
                type="password"
                placeholder="Password"
                className="flex-1 p-2 border rounded"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="flex-1 p-2 border rounded"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="terms" className="mr-2" required />
              <label htmlFor="terms">
                I agree to the <a href="#">Terms of Service</a> and{" "}
                <a href="#">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
              {activeTab === "sme" ? "Create SME Account" : "Create Vendor Account"}
            </button>
          </form>
        </div>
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
