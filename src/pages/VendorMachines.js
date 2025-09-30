import React from "react";

const VendorMachines = () => {
  const machines = [
    { id: 1, type: "3D Printer", status: "Free" },
    { id: 2, type: "CNC Machine", status: "Busy" },
  ];

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded p-6">
      <h2 className="text-xl font-bold mb-4">My Machines</h2>
      <ul>
        {machines.map((machine) => (
          <li key={machine.id} className="p-2 border-b">
            {machine.type} - <span className="font-semibold">{machine.status}</span>
          </li>
        ))}
      </ul>
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded">
        Add New Machine
      </button>
    </div>
  );
};

export default VendorMachines;
