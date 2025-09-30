import React from "react";

const SMEJobForm = () => {
  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded p-6">
      <h2 className="text-xl font-bold mb-4">Submit Job Request</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Process Type" className="w-full p-2 border rounded" />
        <input type="number" placeholder="Quantity" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Material" className="w-full p-2 border rounded" />
        <input type="date" placeholder="Deadline" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Location" className="w-full p-2 border rounded" />
        <input type="file" className="w-full p-2 border rounded" />
        <button className="w-full bg-green-600 text-white py-2 rounded">Submit Request</button>
      </form>
    </div>
  );
};

export default SMEJobForm;
