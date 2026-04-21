// EventDetail.jsx
import React, { useContext, useEffect, useState } from "react"; // ✅ FIX 2: default import
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/axios";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";

export default function EventDetail() {
  // ✅ FIX 1: hooks inside component
  // ✅ FIX 4: initialise as array, not string
  // ✅ FIX 5: renamed to `events` to match JSX usage
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false); // ✅ FIX 3: loading state declared
  const [error, setError] = useState('');        // ✅ FIX 10: error shown in UI

  const fetchData = async () => {               // ✅ FIX 1: defined inside component
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/events'); // ✅ FIX 7: destructure .data from axios response
      console.log(data);
      setEvents(data);
    } catch (err) {
      setError('Failed to load events. Please try again.'); // ✅ FIX 10
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();                                 // ✅ FIX 6: actually call fetchData on mount
  }, []);

  if (loading) {
    return (
      <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center text-white">
        <p className="text-xl animate-pulse">Loading events...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex flex-col items-center text-white py-10">
      <h1 className="text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Upcoming Events
      </h1>

      {/* ✅ FIX 10: render error if fetch failed */}
      {error && (
        <p className="text-red-400 mb-6">{error}</p>
      )}

      {!error && events.length === 0 && (
        <p className="text-gray-400">No upcoming events found.</p>
      )}

      <div className="flex flex-wrap gap-6 justify-center">
        {events.map((event) => (  // ✅ FIX 8: removed index-as-key
          <div
            key={event._id}       // ✅ FIX 8: stable key from DB id
            className="bg-white/10 backdrop-blur-md p-5 rounded-lg shadow-lg flex flex-col justify-between w-80"
          >
            <h2 className="text-xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              {event.title}
            </h2>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="text-purple-400" size={18} />
                <p className="text-gray-300 text-sm">{event.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-pink-400" size={18} />
                <p className="text-gray-300 text-sm">{event.location}</p>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-purple-400" size={18} />
                <p className="text-gray-300 text-sm">{event.availableSeats ?? event.seats} seats</p>
              </div>
            </div>

            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              {event.description}
            </p>

            {/* ✅ FIX 9: include event._id in route so BookConfirmation's useParams works */}
            <Link to={`/bookConfirmation`} state={{ event }}>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 cursor-pointer px-4 py-2 rounded-md font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/50 transition inline-flex items-center gap-2 self-center">
                Book Ticket <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}