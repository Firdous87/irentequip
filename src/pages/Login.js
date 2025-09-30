import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";

const SMELogin = () => {
  const [activeTab, setActiveTab] = useState("sme");
  const navigate = useNavigate();

  const handleLogin = (type) => {
    // For now we directly navigate — later you can add authentication
    if (type === "sme") {
      navigate("/sme/dashboard");
    } else if (type === "vendor") {
      navigate("/vendor/dashboard");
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

      {activeTab === "sme" ? (
        <LoginForm
          title="SME Login"
          emailPlaceholder="Enter your SME email"
          passwordPlaceholder="Enter SME password"
          buttonText="Login as SME"
          onLogin={() => handleLogin("sme")}
        />
      ) : (
        <LoginForm
          title="Machine Owner Login"
          emailPlaceholder="Enter your vendor email"
          passwordPlaceholder="Enter vendor password"
          buttonText="Login as Vendor"
          onLogin={() => handleLogin("vendor")}
        />
      )}
    </div>
  );
};

export default SMELogin;
