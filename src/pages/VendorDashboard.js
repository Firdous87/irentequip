import React, { useState, useEffect } from "react";
import axios from "axios";

export default function VendorDashboard({ user }) { // user object from auth context
  const [equipmentStatus, setEquipmentStatus] = useState([]);
  const [stats, setStats] = useState({
    totalMachines: 0,
    activeRentals: 0,
    earnings: 0,
    utilizationRate: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMachine, setNewMachine] = useState({
    name: "",
    type: "",
    capacity: "",
    location: "",
    hourlyRate: "",
    availability: "Available",
    specifications: "",
  });

  const token = localStorage.getItem("token"); // JWT token saved on login

  // Fetch equipment when component mounts
  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/equipment", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data;
      setEquipmentStatus(data);

      // Update stats
      const total = data.length;
      const active = data.filter(e => e.availability === "Active").length;
      const earnings = data.reduce((sum, e) => sum + (e.hourlyRate || 0), 0);
      const utilization = total ? Math.round((active / total) * 100) : 0;

      setStats({ totalMachines: total, activeRentals: active, earnings, utilizationRate: utilization });

      // Generate recent activity (for demo, show equipment added)
      const activities = data.map(e => ({
        icon: "fas fa-check-circle",
        type: e.availability === "Active" ? "success" : "info",
        text: `${e.name} added`,
        time: "Just now",
        amount: e.hourlyRate ? `₹${e.hourlyRate}/hour` : null,
      }));
      setRecentActivities(activities);
    } catch (err) {
      console.log(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMachine({ ...newMachine, [name]: value });
  };

  const handleAddMachine = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/equipment", newMachine, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShowAddForm(false);
      setNewMachine({
        name: "",
        type: "",
        capacity: "",
        location: "",
        hourlyRate: "",
        availability: "Available",
        specifications: "",
      });
      fetchEquipment(); // Refresh dashboard after adding
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="bg-blue-800 text-white w-64 flex flex-col">
        <div className="p-6 text-center border-b border-blue-700">
          <h1 className="text-2xl font-bold">IRent<span className="text-yellow-400">Equip</span></h1>
        </div>
        <nav className="flex-1">
          <ul>
            {["Home", "Manage Equipment", "Status of Equipment", "Earnings", "Profile"].map(name => (
              <li key={name}>
                <button className="flex items-center px-4 py-3 w-full text-left hover:bg-blue-700">
                  <span className="ml-2">{name}</span>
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
            <p>Welcome back, {user?.companyName || "Vendor"}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <i className="fas fa-bell text-xl"></i>
              <span className="absolute top-0 right-0 bg-red-500 text-xs rounded-full px-1">{recentActivities.length}</span>
            </div>
            <div className="flex items-center space-x-2">
              <img src={`https://ui-avatars.com/api/?name=${user?.companyName || "Vendor"}&background=0056b3&color=fff`} alt="Profile" className="w-10 h-10 rounded-full" />
              <span>{user?.companyName || "Vendor"}</span>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white p-4 rounded shadow flex items-center">
            <div className="p-3 bg-blue-100 rounded-full"><i className="fas fa-cogs text-blue-600"></i></div>
            <div className="ml-4">
              <h3 className="text-xl font-bold">{stats.totalMachines}</h3>
              <p className="text-gray-600">Total Machines</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded shadow flex items-center">
            <div className="p-3 bg-green-100 rounded-full"><i className="fas fa-play-circle text-green-600"></i></div>
            <div className="ml-4">
              <h3 className="text-xl font-bold">{stats.activeRentals}</h3>
              <p className="text-gray-600">Active Rentals</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded shadow flex items-center">
            <div className="p-3 bg-yellow-100 rounded-full"><i className="fas fa-rupee-sign text-yellow-600"></i></div>
            <div className="ml-4">
              <h3 className="text-xl font-bold">₹{stats.earnings}</h3>
              <p className="text-gray-600">Monthly Earnings</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded shadow flex items-center">
            <div className="p-3 bg-purple-100 rounded-full"><i className="fas fa-chart-line text-purple-600"></i></div>
            <div className="ml-4">
              <h3 className="text-xl font-bold">{stats.utilizationRate}%</h3>
              <p className="text-gray-600">Utilization Rate</p>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Recent Activity</h3>
            </div>
            <div>
              {recentActivities.length === 0 ? <p className="text-gray-500">No activity yet</p> : 
                recentActivities.map((act, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b py-2">
                    <div className="flex items-center space-x-3">
                      <i className={`${act.icon} text-xl ${act.type === "success" ? "text-green-500" : "text-blue-500"}`}></i>
                      <div>
                        <p>{act.text}</p>
                        <span className="text-sm text-gray-500">{act.time}</span>
                      </div>
                    </div>
                    {act.amount && <span className="font-bold">{act.amount}</span>}
                  </div>
                ))
              }
            </div>
          </div>

          {/* Equipment Status */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-bold mb-4">Equipment Status</h3>
            <div>
              {equipmentStatus.length === 0 ? <p className="text-gray-500">No machines added yet</p> :
                equipmentStatus.map((equip, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b py-3">
                    <div>
                      <h4 className="font-bold">{equip.name}</h4>
                      <p>{equip.specifications}</p>
                      <p className="text-sm text-gray-500">{equip.hourlyRate ? `₹${equip.hourlyRate}/hour` : ""}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-white text-sm ${
                      equip.availability === "Active" ? "bg-green-500" :
                      equip.availability === "Available" ? "bg-blue-500" : "bg-yellow-500"
                    }`}>
                      {equip.availability}
                    </span>
                  </div>
                ))
              }
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-6">
          <h3 className="text-lg font-bold mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button onClick={() => setShowAddForm(true)} className="bg-blue-600 text-white p-4 rounded flex flex-col items-center hover:bg-blue-700">
              <i className="fas fa-plus text-xl"></i>
              <span>Add New Equipment</span>
            </button>
          </div>
        </section>

        {/* Add Equipment Form */}
        {showAddForm && (
          <div className="mt-6 bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold mb-4">Add New Equipment</h3>
            <form onSubmit={handleAddMachine} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="name" placeholder="Machine Name" value={newMachine.name} onChange={handleInputChange} className="border p-2 rounded" required />
              <input name="type" placeholder="Machine Type" value={newMachine.type} onChange={handleInputChange} className="border p-2 rounded" required />
              <input name="capacity" placeholder="Capacity" value={newMachine.capacity} onChange={handleInputChange} className="border p-2 rounded" required />
              <input name="location" placeholder="Location" value={newMachine.location} onChange={handleInputChange} className="border p-2 rounded" required />
              <input name="hourlyRate" type="number" placeholder="Hourly Rate" value={newMachine.hourlyRate} onChange={handleInputChange} className="border p-2 rounded" required />
              <select name="availability" value={newMachine.availability} onChange={handleInputChange} className="border p-2 rounded">
                <option value="Available">Available</option>
                <option value="Active">Active</option>
                <option value="Maintenance">Maintenance</option>
              </select>
              <textarea name="specifications" placeholder="Specifications" value={newMachine.specifications} onChange={handleInputChange} className="border p-2 rounded col-span-2" required />
              <div className="col-span-2 flex justify-end space-x-2">
                <button type="button" onClick={() => setShowAddForm(false)} className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Machine</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
