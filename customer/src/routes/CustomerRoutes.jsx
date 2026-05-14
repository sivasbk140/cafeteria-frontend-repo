import { Navigate, Route, Routes } from "react-router-dom";
import SideBar from "../components/SideBar.jsx";
import { CartProvider } from "../context/CartContext.jsx";
import { UserProvider, useUser } from "../context/UserContext.jsx";
import Checkout from "../screens/Checkout.jsx";
import FoodItems from "../screens/FoodItems.jsx";
import Home from "../screens/Home.jsx";
import Login from "../screens/Login.jsx";
import Menus from "../screens/Menus.jsx";
import MyCart from "../screens/MyCart.jsx";
import MyOrders from "../screens/MyOrders.jsx";
import OrderConfirmation from "../screens/OrderConfirmation.jsx";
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
    <CartProvider>
      <div className="d-flex vh-100 overflow-hidden">
        <SideBar />
        <div className="flex-grow-1 d-flex flex-column overflow-hidden">
          <Routes>
            <Route path="/" element={<Navigate to="/food-items" replace />} />
            <Route
              path="/login"
              element={<Navigate to="/food-items" replace />}
            />
            <Route
              path="/register"
              element={<Navigate to="/food-items" replace />}
            />
            <Route path="/home" element={<Home />} />
            <Route path="/food-items" element={<FoodItems />} />
            <Route path="/menus" element={<Menus />} />
            <Route path="/my-cart" element={<MyCart />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
          </Routes>
        </div>
      </div>
    </CartProvider>
  );
}

function CustomerRoutes() {
  return (
    <UserProvider>
      <AuthenticatedApp />
    </UserProvider>
  );
}

export default CustomerRoutes;
