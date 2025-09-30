import React, { useState, useEffect } from "react";

export default function VendorDashboard() {
  const [activeNav, setActiveNav] = useState("Home");

  const navItems = [
    { name: "Home", icon: "fas fa-home" },
    { name: "Manage Equipment", icon: "fas fa-cogs" },
    { name: "Status of Equipment", icon: "fas fa-chart-bar" },
    { name: "Earnings", icon: "fas fa-rupee-sign" },
    { name: "Profile", icon: "fas fa-user" },
  ];

  const stats = [
    { icon: "fas fa-cogs", value: "15", label: "Total Machines" },
    { icon: "fas fa-play-circle", value: "12", label: "Active Rentals" },
    { icon: "fas fa-rupee-sign", value: "₹6,84,240", label: "Monthly Earnings" },
    { icon: "fas fa-chart-line", value: "82%", label: "Utilization Rate" },
  ];

  const recentActivities = [
    { icon: "fas fa-check-circle", type: "success", text: "CNC Machine #5 rental started", time: "2 hours ago", amount: "+₹26,500" },
    { icon: "fas fa-exclamation-triangle", type: "warning", text: "3D Printer #2 requires maintenance", time: "5 hours ago" },
    { icon: "fas fa-check-circle", type: "success", text: "Injection Molder #3 rental completed", time: "1 day ago", amount: "+₹70,500" },
    { icon: "fas fa-info-circle", type: "info", text: "New rental request for Lathe Machine #1", time: "2 days ago" },
  ];

  const equipmentStatus = [
    { name: "CNC Machine #5", status: "Active", info: "Rented to: AutoParts India Ltd.", earning: "₹2,500/hour" },
    { name: "3D Printer #2", status: "Available", info: "Available for rent", earning: "₹1,800/hour" },
    { name: "Injection Molder #3", status: "Maintenance", info: "Maintenance required", earning: "₹3,200/hour" },
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="bg-blue-800 text-white w-64 flex flex-col">
        <div className="p-6 text-center border-b border-blue-700">
          <h1 className="text-2xl font-bold">IRent<span className="text-yellow-400">Equip</span></h1>
        </div>
        <nav className="flex-1">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => setActiveNav(item.name)}
                  className={`flex items-center px-4 py-3 w-full text-left hover:bg-blue-700 ${
                    activeNav === item.name ? "bg-blue-700" : ""
                  }`}
                >
                  <i className={`${item.icon} w-6`}></i>
                  <span className="ml-2">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-blue-700">
          <button className="flex items-center w-full text-left hover:bg-blue-700 p-2 rounded">
            <i className="fas fa-sign-out-alt w-6"></i>
            <span className="ml-2">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Vendor Dashboard</h2>
            <p>Welcome back, TechMachinery India</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <i className="fas fa-bell text-xl"></i>
              <span className="absolute top-0 right-0 bg-red-500 text-xs rounded-full px-1">3</span>
            </div>
            <div className="flex items-center space-x-2">
              <img src="https://ui-avatars.com/api/?name=Tech+Machinery&background=0056b3&color=fff" alt="Profile" className="w-10 h-10 rounded-full" />
              <span>TechMachinery India</span>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-4 rounded shadow flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <i className={`${stat.icon} text-blue-600`}></i>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Recent Activity */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Activity Card */}
          <div className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Recent Activity</h3>
              <button className="text-blue-600">View All</button>
            </div>
            <div>
              {recentActivities.map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between border-b py-2">
                  <div className="flex items-center space-x-3">
                    <i className={`${activity.icon} text-xl ${
                      activity.type === "success" ? "text-green-500" :
                      activity.type === "warning" ? "text-yellow-500" :
                      activity.type === "info" ? "text-blue-500" : ""
                    }`}></i>
                    <div>
                      <p>{activity.text}</p>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                  {activity.amount && <span className="font-bold">{activity.amount}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Status */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-bold mb-4">Equipment Status</h3>
            <div>
              {equipmentStatus.map((equip, idx) => (
                <div key={idx} className="flex justify-between items-center border-b py-3">
                  <div>
                    <h4 className="font-bold">{equip.name}</h4>
                    <p>{equip.info}</p>
                    <p className="text-sm text-gray-500">{equip.earning}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-white text-sm ${
                    equip.status === "Active" ? "bg-green-500" :
                    equip.status === "Available" ? "bg-blue-500" :
                    "bg-yellow-500"
                  }`}>
                    {equip.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-6">
          <h3 className="text-lg font-bold mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-blue-600 text-white p-4 rounded flex flex-col items-center hover:bg-blue-700">
              <i className="fas fa-plus text-xl"></i>
              <span>Add New Equipment</span>
            </button>
            <button className="bg-green-600 text-white p-4 rounded flex flex-col items-center hover:bg-green-700">
              <i className="fas fa-file-invoice text-xl"></i>
              <span>Generate Report</span>
            </button>
            <button className="bg-yellow-500 text-white p-4 rounded flex flex-col items-center hover:bg-yellow-600">
              <i className="fas fa-calendar-alt text-xl"></i>
              <span>View Schedule</span>
            </button>
            <button className="bg-red-600 text-white p-4 rounded flex flex-col items-center hover:bg-red-700">
              <i className="fas fa-wrench text-xl"></i>
              <span>Maintenance</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

