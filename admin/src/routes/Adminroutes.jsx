import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/Login.jsx";
import FoodItems from "../screens/FoodItems";
import Sidebar from "../components/SideBar";
import NavBar from "../components/NavBar";
import Users from "../screens/Users";
import Orders from "../screens/Orders";
import Dashboard from "../screens/Dashboard";
import Chat from "../features/Chat";
import Menus from "../screens/Menus";
import Admindelivery from "../screens/Admindelivery";
import Profile from "../screens/Profile";
import { UserProvider, useUser } from "../lib/UserContext.jsx";

function AuthenticatedApp() {
  const { isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="bg-body-tertiary d-flex vh-100">
      {/* Sidebar */}
      <div className="bg-body flex-shrink-0" style={{ width: "250px" }}>
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-grow-1 d-flex flex-column overflow-hidden">
        <NavBar />

        <div className="flex-grow-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/food-items" element={<FoodItems />} />
            <Route path="/menus" element={<Menus />} />
            <Route path="/users" element={<Users />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/delivery" element={<Admindelivery />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function Adminroutes() {
  return (
    <UserProvider>
      <AuthenticatedApp />
    </UserProvider>
  );
}

export default Adminroutes;
