import React, { useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  CheckCircle,
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";

export default function BookConfirmation() {
  const location = useLocation();
  const navigate = useNavigate(); // ✅ FIX
  const { user } = useContext(AuthContext);

  const { event } = location.state || {};

  // ✅ Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!event) {
    return (
      <p className="text-white text-center mt-20">
        No event selected. Please go back and choose an event.
      </p>
    );
  }

  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center text-white py-12 px-6">
      
      <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg w-full max-w-6xl flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side */}
        <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-white/20">
          <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            {event.title}
          </h2>
          <p className="text-gray-300 text-sm">
            {event.description}
          </p>
        </div>

        {/* Right Side */}
        <div className="flex-1 p-8 flex flex-col gap-5">
          
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-600">
            Ticket Information
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="text-green-400" size={20} />
              <p>Ticket Price: ₹{event.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <Users className="text-purple-400" size={20} />
              <p>Availability: {event.seats}</p>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="text-pink-400" size={20} />
              <p>Date: {event.date}</p>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="text-purple-400" size={20} />
              <p>Location: {event.location}</p>
            </div>
          </div>

          {/* Button */}
          <button className="mt-6 bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition inline-flex items-center gap-2">
            <CheckCircle size={18} />
            Confirm Registration
          </button>
        </div>
      </div>
    </div>
  );
}