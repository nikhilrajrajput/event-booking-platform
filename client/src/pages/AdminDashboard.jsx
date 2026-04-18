import React from "react";
import { Users, Calendar, Settings, BarChart } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white/10 backdrop-blur-md p-6 flex flex-col space-y-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Admin Panel
        </h2>
        <nav className="flex flex-col space-y-4">
          <a href="/dashboard" className="hover:text-purple-400 transition">Dashboard</a>
          <a href="/users" className="hover:text-purple-400 transition">Users</a>
          <a href="/events" className="hover:text-purple-400 transition">Events</a>
          <a href="/settings" className="hover:text-purple-400 transition">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-4xl font-bold mb-8">Welcome, Admin</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex items-center gap-4 hover:bg-white/20 transition">
            <Users size={40} className="text-purple-400" />
            <div>
              <h3 className="text-xl font-bold">Total Users</h3>
              <p className="text-gray-300">1,245</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex items-center gap-4 hover:bg-white/20 transition">
            <Calendar size={40} className="text-pink-400" />
            <div>
              <h3 className="text-xl font-bold">Upcoming Events</h3>
              <p className="text-gray-300">32</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex items-center gap-4 hover:bg-white/20 transition">
            <BarChart size={40} className="text-purple-400" />
            <div>
              <h3 className="text-xl font-bold">Revenue</h3>
              <p className="text-gray-300">$12,340</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <ul className="space-y-3 text-gray-300">
            <li>✔ User John registered</li>
            <li>✔ Event "Tech Conference" created</li>
            <li>✔ Payment received from Sarah</li>
          </ul>
        </div>
      </main>
    </div>
  );
}