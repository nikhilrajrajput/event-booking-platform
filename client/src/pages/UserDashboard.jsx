import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/axios";
import { Link, useNavigate } from "react-router-dom";
import { FaTicketAlt, FaTimesCircle } from "react-icons/fa";

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchBookings();
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get("/bookings/my");
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings", error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await api.delete(`/bookings/${id}`);
        fetchBookings();
      } catch (error) {
        alert(error.response?.data?.message || "Error cancelling booking");
      }
    }
  };

  // ✅ Loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white">
        <p className="text-xl font-semibold">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Profile Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center gap-6 shadow-lg">
          <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center text-3xl font-bold uppercase">
            {user?.name?.charAt(0)}
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Welcome, {user?.name}
            </h1>
            <p className="text-gray-300 mt-1">User Dashboard</p>
          </div>
        </div>

        {/* Heading */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <FaTicketAlt /> My Bookings
          </h2>
        </div>

        {/* Empty State */}
        {bookings.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-10 text-center shadow-lg">
            <FaTicketAlt className="text-4xl mx-auto text-gray-400 mb-4" />
            <p className="text-lg text-gray-300 mb-6">
              You haven't booked any events yet.
            </p>

            <Link
              to="/"
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-bold hover:shadow-lg transition"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg hover:shadow-purple-500/20 transition flex flex-col"
              >

                {/* Card Content */}
                <div className="p-6 flex-grow">
                  {booking.eventId ? (
                    <>
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold">
                          {booking.eventId.title}
                        </h3>

                        <div className="flex flex-col gap-1 items-end text-xs font-bold uppercase">

                          {/* Status */}
                          <span
                            className={`px-2 py-1 rounded ${
                              booking.status === "confirmed"
                                ? "bg-green-500/20 text-green-400"
                                : booking.status === "cancelled"
                                ? "bg-red-500/20 text-red-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {booking.status}
                          </span>

                          {/* Payment */}
                          {booking.status !== "cancelled" && (
                            <span
                              className={`px-2 py-1 rounded ${
                                booking.paymentStatus === "paid"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-gray-500/20 text-gray-300"
                              }`}
                            >
                              {booking.paymentStatus.replace("_", " ")}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Details */}
                      <div className="text-sm text-gray-300 space-y-1">
                        <p>
                          <strong>Date:</strong>{" "}
                          {new Date(
                            booking.eventId.date
                          ).toLocaleDateString()}
                        </p>

                        <p>
                          <strong>Amount:</strong>{" "}
                          {booking.amount === 0
                            ? "Free"
                            : `₹${booking.amount}`}
                        </p>

                        <p>
                          <strong>Requested:</strong>{" "}
                          {new Date(
                            booking.bookedAt
                          ).toLocaleDateString()}
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="text-red-400 italic">
                      Event not available
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 flex justify-between items-center">
                  {booking.eventId && booking.status !== "cancelled" ? (
                    <>
                      <Link
                        to={`/events/${booking.eventId._id}`}
                        className="text-purple-400 font-semibold hover:underline"
                      >
                        View Event
                      </Link>

                      <button
                        onClick={() => cancelBooking(booking._id)}
                        className="text-red-400 hover:text-red-600 flex items-center gap-1"
                      >
                        <FaTimesCircle /> Cancel
                      </button>
                    </>
                  ) : (
                    <p className="text-gray-400 text-sm italic w-full text-center">
                      Booking Cancelled
                    </p>
                  )}
                </div>

              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;