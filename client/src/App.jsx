import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ResourceForm from "./pages/ResourceForm";

export default function App() {
  return <><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/resources" element={<Resources />} />
    <Route path="/resources/:id" element={<ResourceDetails />} />
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/admin/resources/new" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
    <Route path="/admin/resources/:id/edit" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
    <Route path="*" element={<main className="page section"><h1>Page not found</h1></main>} />
  </Routes><Footer /></>;
}
