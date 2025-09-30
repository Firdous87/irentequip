import React from "react";

const SMEOrders = () => {
  const dummyOrders = [
    { id: 1, process: "3D Printing", status: "In Progress" },
    { id: 2, process: "CNC Milling", status: "Completed" },
  ];

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded p-6">
      <h2 className="text-xl font-bold mb-4">My Orders</h2>
      <ul>
        {dummyOrders.map((order) => (
          <li key={order.id} className="p-2 border-b">
            <strong>{order.process}</strong> - {order.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SMEOrders;
