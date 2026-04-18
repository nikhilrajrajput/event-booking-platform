import React from 'react';
import { ArrowRight, Calendar, Shield, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Home() {
    return (
        <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen text-white">

            {/* Hero Section */}
            <section className="px-8 py-20 text-center">
                <h2 className="text-6xl font-bold mb-6 leading-tight">
                    Discover & Book <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                        Exciting Events Near You
                    </span>
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                    From concerts to conferences — find and book tickets instantly with our platform.
                </p>
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition inline-flex items-center gap-2">
                  <Link to="/event-detail" > Browse Events </Link> <ArrowRight size={20} />
                </button>
            </section>

            {/* Features Section */}
            <section className="px-8 py-20">
                <h3 className="text-4xl font-bold text-center mb-16">Why Book With Us</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    
                    {/* Feature 1 */}
                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl hover:bg-white/20 transition">
                        <Ticket size={40} className="text-purple-400 mb-4" />
                        <h4 className="text-xl font-bold mb-3">Wide Selection</h4>
                        <p className="text-gray-300">Access thousands of events across categories and locations.</p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl hover:bg-white/20 transition">
                        <Shield size={40} className="text-pink-400 mb-4" />
                        <h4 className="text-xl font-bold mb-3">Secure Payments</h4>
                        <p className="text-gray-300">Book with confidence using our safe and reliable payment system.</p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl hover:bg-white/20 transition">
                        <Calendar size={40} className="text-purple-400 mb-4" />
                        <h4 className="text-xl font-bold mb-3">Easy Booking</h4>
                        <p className="text-gray-300">Reserve your spot in just a few clicks — hassle-free.</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-8 py-20 text-center bg-gradient-to-r from-purple-600/20 to-pink-600/20">
                <h3 className="text-4xl font-bold mb-6">Ready to join the fun?</h3>
                 <Link to="/event-detail"><button className="bg-gradient-to-r from-purple-600 to-pink-600  cursor-pointer px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition">
                   Book Your Tickets Now 
                </button> </Link>
            </section>

            {/* Footer */}
            <footer className="px-8 py-8 text-center border-t border-white/10">
                <p className="text-gray-400">&copy; 2026 Eventify. All rights reserved.</p>
            </footer>
        </div>
    );
}