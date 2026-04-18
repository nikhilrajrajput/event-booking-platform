// EventDetail.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";

const events = [
  {
    title: "Tech Conference 2026",
    date: "April 25, 2026 • 10:00 AM",
    location: "Rajarhat Convention Center, Kolkata",
    seats: "150 / 200",
    price: "₹1500",
    description:
      "Join us for an exciting day of innovation, networking, and learning at Tech Conference 2026. Explore the latest trends in AI, cloud computing, and modern web development with industry leaders and professionals.",
  },
  {
    title: "Startup Summit 2026",
    date: "May 10, 2026 • 9:30 AM",
    location: "Bangalore International Expo Center",
    seats: "80 / 100",
    price: "₹1200",
    description:
      "A gathering of entrepreneurs, investors, and innovators. Discover new startups, pitch your ideas, and connect with industry experts.",
  },
  {
    title: "AI Workshop",
    date: "June 5, 2026 • 2:00 PM",
    location: "Hyderabad Tech Hub",
    seats: "45 / 50",
    price: "₹800",
    description:
      "Hands-on workshop on building AI-powered applications. Learn from professionals and gain practical experience with modern tools.",
  },
];

export default function EventDetail() {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex flex-col items-center text-white py-10">
      <h1 className="text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Upcoming Events
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {events.map((event, index) => (
          <div
            key={index}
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
                <p className="text-gray-300 text-sm">{event.seats}</p>
              </div>
            </div>

            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              {event.description}
            </p>

            {/* Pass single event object via state */}
            <Link to="/bookConfirmation" state={{ event }}>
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