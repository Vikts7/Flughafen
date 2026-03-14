import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Flights from "./pages/Flights";
import AdminPanel from "./pages/AdminPanel";
import AdminUsers from "./pages/AdminUsers";
import FlightDetails from "./pages/FlightDetails";
import AdminAddFlight from "./pages/AdminAddFlight";
import Register from "./pages/Register";
import ReserveFlight from "./pages/ReserveFlight";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-3">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Flights />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/flights/:id" element={<FlightDetails />} />
          <Route path="/admin/flights/add" element={<AdminAddFlight />} />
          <Route path="/reserve/:id" element={<ReserveFlight />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
