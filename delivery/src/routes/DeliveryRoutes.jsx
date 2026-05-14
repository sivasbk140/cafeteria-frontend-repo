import { Navigate, Route, Routes } from "react-router-dom";
import SideBar from "../components/SideBar.jsx";
import { UserProvider, useUser } from "../context/UserContext.jsx";
import AssignedOrders from "../screens/AssignedOrders.jsx";
import Login from "../screens/Login.jsx";
import Profile from "../screens/Profile.jsx";
import Register from "../screens/Register.jsx";

function AuthenticatedApp() {
  const { isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="d-flex vh-100 overflow-hidden">
      <SideBar />
      <div className="flex-grow-1 d-flex flex-column overflow-hidden">
        <Routes>
          <Route path="/" element={<Navigate to="/orders" replace />} />
          <Route path="/login" element={<Navigate to="/orders" replace />} />
          <Route path="/register" element={<Navigate to="/orders" replace />} />
          <Route path="/orders" element={<AssignedOrders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/orders" replace />} />
        </Routes>
      </div>
    </div>
  );
}

function DeliveryRoutes() {
  return (
    <UserProvider>
      <AuthenticatedApp />
    </UserProvider>
  );
}

export default DeliveryRoutes;
