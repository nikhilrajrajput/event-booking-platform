import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import api from '../utils/axios';
import { Calendar, MapPin, Users, DollarSign, CheckCircle } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

export default function BookConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { id } = useParams();

  const [eve, setEve] = useState(location.state?.event || null);
  const [loading, setLoading] = useState(!location.state?.event);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    if (eve) return;
    const fetchEvent = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        setEve(data);
      } catch (err) {
        setError('Failed to load event details');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  // ✅ FIX 1: removed console.log(eve)

  const handleBooking = async () => {
    if (!user) { navigate('/login'); return; }

    setBookingLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      if (!showOTP) {
        await api.post('/bookings/send-otp');
        setShowOTP(true);
        setSuccessMsg('OTP sent to your email. Please verify to confirm booking.');
      } else {
        await api.post('/bookings', { eventId: id, otp });
        setSuccessMsg('Booking confirmed! Awaiting admin approval.');
        setShowOTP(false);
        setEve(prev => ({ ...prev, availableSeats: prev.availableSeats - 1 }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center text-white">
      <p className="text-xl animate-pulse">Loading event...</p>
    </div>
  );

  if (!eve) return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center text-white">
      <p className="text-xl">Event not found.</p>
    </div>
  );

  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center text-white py-12 px-6">
      <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg w-full max-w-6xl overflow-hidden flex flex-col">

        {/* ✅ NEW: Event Image Banner */}
        {eve.image && (
          <div className="w-full h-72 overflow-hidden relative">
            <img
              src={eve.image}
              alt={eve.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay so text beneath blends smoothly */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/80" />
          </div>
        )}

        {/* Card Body */}
        <div className="flex flex-col md:flex-row">

          {/* Left Side */}
          <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-white/20">
            <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              {eve.title}
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">{eve.description}</p>

            {/* Category badge if present */}
            {eve.category && (
              <span className="inline-block mt-4 px-3 py-1 text-xs font-semibold rounded-full bg-purple-600/40 border border-purple-500/50 text-purple-300">
                {eve.category}
              </span>
            )}
          </div>

          {/* Right Side */}
          <div className="flex-1 p-8 flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-600">
              Ticket Information
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="text-green-400" size={20} />
                {/* ✅ FIX 2: support both ticketPrice and price field names */}
                <p>Ticket Price: ₹{eve.ticketPrice ?? eve.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-purple-400" size={20} />
                {/* ✅ FIX 3: corrected order — available out of total */}
                <p>Seats Available: {eve.availableSeats ?? eve.seats} / {eve.totalSeats} </p>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="text-pink-400" size={20} />
                <p>Date: {eve.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-purple-400" size={20} />
                <p>Location: {eve.location}</p>
              </div>
            </div>

            {/* Feedback messages */}
            {error && <p className="text-red-400 text-sm">{error}</p>}
            {successMsg && <p className="text-green-400 text-sm">{successMsg}</p>}

            {/* OTP input shown after first click */}
            {showOTP && (
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none"
              />
            )}

            <button
              onClick={handleBooking}
              disabled={bookingLoading}
              className="mt-6 bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition inline-flex items-center gap-2 disabled:opacity-50"
            >
              <CheckCircle size={18} />
              {bookingLoading ? 'Processing...' : showOTP ? 'Verify & Confirm' : 'Confirm Registration'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}