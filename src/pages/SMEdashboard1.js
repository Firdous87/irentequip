import React from "react";

const SMEdashboard1 = () => {
  const tasks = [
    {
      id: "TASK001",
      name: "Produce Aluminum Brackets",
      product: "Aluminum Parts",
      priority: "high",
      status: "assigned",
      machine: "CNC-001",
      location: "Mumbai",
    },
    {
      id: "TASK002",
      name: "CNC Machining",
      product: "Steel Components",
      priority: "medium",
      status: "pending",
      machine: "Not assigned",
      location: "Delhi",
    },
    {
      id: "TASK003",
      name: "3D Printing",
      product: "Prototypes",
      priority: "low",
      status: "completed",
      machine: "3DP-001",
      location: "Bangalore",
    },
  ];

  const machineLocations = [
    {
      name: "CNC Machine 001",
      type: "CNC",
      capacity: "High",
      location: "Mumbai",
      status: "available",
    },
    {
      name: "3D Printer 002",
      type: "3D Printer",
      capacity: "Medium",
      location: "Delhi",
      status: "busy",
      task: "TASK001",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg min-h-screen p-5">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">
          IRentEquip
          <span className="block text-sm text-gray-500 font-medium">
            Smart Equipment Rental
          </span>
        </h1>
        <nav className="space-y-2">
          {["Overview", "Machines", "Tasks", "Intelligent Assign", "Analytics"].map(
            (item) => (
              <button
                key={item}
                className="w-full text-left px-4 py-2 rounded hover:bg-blue-50 font-medium text-gray-700"
              >
                {item}
              </button>
            )
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Dashboard Overview</h2>
          <div className="flex items-center gap-3">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
              SME
            </span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2">
              New Task
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="shadow-md rounded-lg bg-white p-4">
            <h3 className="text-sm text-gray-500">Total Tasks</h3>
            <p className="text-3xl font-bold text-blue-700">15</p>
            <p className="text-gray-400 text-sm">Pending: 3 | Assigned: 8</p>
          </div>

          <div className="shadow-md rounded-lg bg-white p-4">
            <h3 className="text-sm text-gray-500">Available Machines</h3>
            <p className="text-3xl font-bold text-green-600">8</p>
            <p className="text-gray-400 text-sm">Total: 12 | Busy: 4</p>
          </div>

          <div className="shadow-md rounded-lg bg-white p-4">
            <h3 className="text-sm text-gray-500">Completion Rate</h3>
            <p className="text-3xl font-bold text-purple-600">75%</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div
                className="bg-green-500 h-2.5 rounded-full"
                style={{ width: "75%" }}
              ></div>
            </div>
            <p className="text-gray-400 text-sm">Auto-assigned: 12 tasks</p>
          </div>

          <div className="shadow-md rounded-lg bg-white p-4">
            <h3 className="text-sm text-gray-500">Smart Assignments</h3>
            <p className="text-3xl font-bold text-orange-600">12</p>
            <p className="text-gray-400 text-sm">Multi-vendor: 5 tasks</p>
          </div>
        </div>

        {/* Recent Tasks & Machine Locations */}
        <div className="grid grid-cols-3 gap-6">
          {/* Recent Tasks */}
          <div className="shadow-md rounded-lg bg-white p-4 col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Recent Tasks</h3>
              <div className="flex gap-2">
                <button className="border border-gray-300 px-3 py-1 rounded hover:bg-gray-100">
                  Check Machines
                </button>
                <button className="border border-gray-300 px-3 py-1 rounded hover:bg-gray-100">
                  Refresh
                </button>
              </div>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm">
                  <th className="pb-2">Task ID</th>
                  <th>Task Name</th>
                  <th>Product</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Machine</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id} className="border-t text-sm">
                    <td>{task.id}</td>
                    <td>{task.name}</td>
                    <td>{task.product}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-white text-xs ${
                          task.priority === "high"
                            ? "bg-red-500"
                            : task.priority === "medium"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          task.status === "completed"
                            ? "bg-green-100 text-green-600"
                            : task.status === "assigned"
                            ? "bg-orange-100 text-orange-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td>{task.machine}</td>
                    <td>{task.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Machine Locations */}
          <div className="shadow-md rounded-lg bg-white p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Machine Locations</h3>
              <button className="border border-gray-300 px-3 py-1 rounded hover:bg-gray-100">
                Refresh
              </button>
            </div>
            <div className="space-y-3">
              {machineLocations.map((machine) => (
                <div
                  key={machine.name}
                  className="border p-3 rounded-lg flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-semibold">{machine.name}</h4>
                    <p className="text-xs text-gray-500">
                      Type: {machine.type} | Capacity: {machine.capacity}
                    </p>
                    <p className="text-sm text-blue-600">{machine.location}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      machine.status === "available"
                        ? "bg-green-100 text-green-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {machine.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SMEdashboard1;
