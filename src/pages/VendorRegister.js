import React from "react";
import { useNavigate } from "react-router-dom";

const VendorRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/vendor/login");
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded p-6">
      <h2 className="text-xl font-bold mb-4">Vendor Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Company Name" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Location" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
        <input type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default VendorRegister;

