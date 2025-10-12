import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SMELogin = () => {
  const [activeTab, setActiveTab] = useState("sme");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send role along with login credentials
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: activeTab }), // <-- role sent
      });

      const result = await res.json();

      if (res.ok) {
        // Save JWT in localStorage
        localStorage.setItem("token", result.token);

        // Redirect based on role
        if (activeTab === "sme") navigate("/sme/dashboard");
        else if (activeTab === "vendor") navigate("/vendor/dashboard");
      } else {
        alert("❌ " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-4">
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={() => setActiveTab("sme")}
          className={`px-4 py-2 font-semibold rounded ${
            activeTab === "sme" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          SME Login
        </button>
        <button
          onClick={() => setActiveTab("vendor")}
          className={`px-4 py-2 font-semibold rounded ${
            activeTab === "vendor" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Machine Owner Login
        </button>
      </div>

      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-xl font-bold">
          {activeTab === "sme" ? "SME Login" : "Vendor Login"}
        </h2>

        <input
          type="email"
          placeholder={`Enter your ${activeTab} email`}
          className="w-full p-2 border rounded"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder={`Enter ${activeTab} password`}
          className="w-full p-2 border rounded"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
          disabled={loading}
        >
          {loading ? "Logging in..." : activeTab === "sme" ? "Login as SME" : "Login as Vendor"}
        </button>
      </form>
    </div>
  );
};

export default SMELogin;
