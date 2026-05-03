import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/login";
import ClientDashboard from "./pages/clientDashbord";
import Booking from "./pages/booking";
import TechnicianDashboard from "./pages/techdash";
import AdminDashboard from "./pages/admindashbord";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/client",
    element: <ClientDashboard />,
  },
  {
    path: "/booking",
    element: <Booking />,
  },
  {
    path: "/technicien",
    element: <TechnicianDashboard />,
  },
  {
    path: "/admin",
    element: <AdminDashboard />,
  },
]);