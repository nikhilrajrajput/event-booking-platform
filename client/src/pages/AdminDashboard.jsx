import React, { useContext, useEffect, useState } from "react";
import {
  Users,
  Calendar,
  BarChart,
  Trash2,
  CheckCircle,
  XCircle,
  PlusCircle
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEventForm, setShowEventForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
    totalSeats: "",
    availableSeats: "",
    ticketPrice: "",
    image: ""
  });

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // ✅ Events
      const { data: eventsData } = await api.get("/events");
      setEvents(eventsData);

      // ✅ FIXED BOOKINGS FETCH
      const { data: bookingData } = await api.get("/bookings/my");
      setBookings(bookingData);

    } catch (error) {
      console.error("Error fetching admin data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post("/events", formData);

      setShowEventForm(false);

      setFormData({
        title: "",
        description: "",
        date: "",
        location: "",
        category: "",
        totalSeats: "",
        availableSeats: "",
        ticketPrice: "",
        image: ""
      });

      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Error creating event");
    }
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm("Delete this event?")) {
      try {
        await api.delete(`/events/${id}`);
        fetchData();
      } catch (error) {
        alert("Error deleting event");
      }
    }
  };

  const handleConfirmBooking = async (id) => {
    try {
      await api.put(`/bookings/${id}/confirm`, {
        paymentStatus: "paid"
      });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Error confirming booking");
    }
  };

  const handleCancelBooking = async (id) => {
    if (window.confirm("Cancel this booking?")) {
      try {
        await api.delete(`/bookings/${id}`);
        fetchData();
      } catch (error) {
        alert(error.response?.data?.message || "Error cancelling booking");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white">
        <p className="text-xl animate-pulse">Loading dashboard...</p>
      </div>
    );
  }

  // ✅ FIXED CALCULATIONS
  const totalEvents = events.length;
  const totalBookings = bookings.length;

  const totalRevenue = bookings
    .filter((b) => b.paymentStatus === "paid")
    .reduce((sum, b) => sum + (b.eventId?.ticketPrice || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">Welcome, Admin</h1>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/10 p-6 rounded-xl flex gap-4">
          <Calendar size={40} className="text-pink-400" />
          <div>
            <h3>Total Events</h3>
            <p className="text-xl font-bold">{totalEvents}</p>
          </div>
        </div>

        <div className="bg-white/10 p-6 rounded-xl flex gap-4">
          <Users size={40} className="text-purple-400" />
          <div>
            <h3>Total Bookings</h3>
            <p className="text-xl font-bold">{totalBookings}</p>
          </div>
        </div>

        <div className="bg-white/10 p-6 rounded-xl flex gap-4">
          <BarChart size={40} className="text-green-400" />
          <div>
            <h3>Revenue</h3>
            <p className="text-xl font-bold">₹{totalRevenue}</p>
          </div>
        </div>
      </div>

      {/* EVENTS */}
      <div className="bg-white/10 p-6 rounded-xl mb-8">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Events</h2>

          <button
            onClick={() => setShowEventForm(!showEventForm)}
            className="bg-purple-600 px-4 py-2 rounded flex gap-2"
          >
            <PlusCircle size={16} />
            {showEventForm ? "Cancel" : "Create Event"}
          </button>
        </div>

        {showEventForm && (
          <form
            onSubmit={handleCreateEvent}
            className="grid grid-cols-2 gap-4 mb-6"
          >
            {[
              { name: "title", placeholder: "Title" },
              { name: "location", placeholder: "Location" },
              { name: "date", type: "date" },
              { name: "category", placeholder: "Category"},
              { name: "totalSeats", placeholder:"total Seats", type: "number" },
              { name: "availableSeats",placeholder:"availableSeats", type: "number" },
              { name: "ticketPrice", placeholder:"price", type: "number" },
              { name: "image", placeholder: "Image URL" }
            ].map(({ name, placeholder, type = "text" }) => (
              <input
                key={name}
                type={type}
                placeholder={placeholder}
                value={formData[name]}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    [name]: e.target.value
                  })
                }
                className="bg-white/10 p-2 rounded"
              />
            ))}

            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
              }
              className="col-span-2 bg-white/10 p-2 rounded"
            />

            <button className="col-span-2 bg-pink-600 py-2 rounded">
              Create Event
            </button>
          </form>
        )}

        {events.map((event) => (
          <div
            key={event._id}
            className="flex justify-between p-3 bg-white/5 mb-2 rounded"
          >
            <div>
              <p className="font-bold">{event.title}</p>
              <small>{event.location}</small>
            </div>

            <button onClick={() => handleDeleteEvent(event._id)}>
              <Trash2 />
            </button>
          </div>
        ))}
      </div>

      {/* BOOKINGS */}
      <div className="bg-white/10 p-6 rounded-xl">
        <h2 className="text-xl mb-4">Bookings</h2>

        {bookings.map((b) => (
          <div
            key={b._id}
            className="flex justify-between p-3 bg-white/5 mb-2 rounded"
          >
            <div>
              <p className="font-bold">{b.eventId?.title}</p>
              <small>₹{b.amount}</small>
            </div>

            <div className="flex gap-2">
              <button onClick={() => handleConfirmBooking(b._id)}>
                <CheckCircle />
              </button>

              <button onClick={() => handleCancelBooking(b._id)}>
                <XCircle />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}