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
import ProtectedRoute from "./components/ProtectedRoute";
import Reservations from "./pages/Reservations";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-3">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Flights />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute roleRequired="admin">
                <AdminPanel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roleRequired="admin">
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route path="/flights/:id" element={<FlightDetails />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route
            path="/admin/flights/add"
            element={
              <ProtectedRoute roleRequired="admin">
                <AdminAddFlight />
              </ProtectedRoute>
            }
          />

          <Route path="/reserve/:id" element={<ReserveFlight />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
