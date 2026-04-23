import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/axios";
import { Calendar, MapPin, Users, DollarSign } from "lucide-react";
import { FaRupeeSign } from "react-icons/fa";

const EventData = () => {
  const { id } = useParams(); // ✅ get event id from URL
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const { data } = await api.get(`/events/${id}`); // ✅ backend API
      setEvent(data);
    } catch (error) {
      console.error("Error fetching event", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white">
        <p className="text-xl animate-pulse">Loading event...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
        <p>Event not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white px-6 py-12 flex justify-center">
      
      <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg max-w-4xl w-full p-8 border border-white/20">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          {event.title}
        </h1>

        {/* Description */}
        <p className="text-gray-300 mb-6">{event.description}</p>

        {/* Details */}
        <div className="grid md:grid-cols-2 gap-4 text-sm">

          <div className="flex items-center gap-2">
            <Calendar className="text-pink-400" />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="text-purple-400" />
            <span>{event.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users className="text-purple-400" />
            <span>{event.availableSeats} seats available</span>
          </div>

          <div className="flex items-center gap-2">
            <FaRupeeSign className="text-green-400" />
            <span>
              {event.ticketPrice === 0 ? "Free" : `${event.ticketPrice}`}
            </span>
          </div>
        </div>

        {/* Action */}
        <button
          onClick={() => navigate(-1)}
          className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-bold hover:shadow-lg transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default EventData;