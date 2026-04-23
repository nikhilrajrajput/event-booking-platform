import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import EventDetail from "./pages/EventDetail";
import UserDashboard from "./pages/UserDashboard";
import BookConfirmation from "./pages/BookConfirmation";
import EventData from "./pages/EventData";

// ✅ IMPORTANT
import AuthProvider from "./context/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/event-detail" element={<EventDetail />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/bookConfirmation" element={<BookConfirmation />} />
          <Route path="/events/:id" element={<EventData/>}/>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;