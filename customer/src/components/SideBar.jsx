import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { useUser } from "../context/UserContext";

function SideBar() {
  const { logout } = useUser();

  return (
    <div
      className="d-flex flex-column height-100 bg-body-secondary"
      style={{ width: "250px" }}
    >
      <div
        className="d-flex align-items-center justify-content-center bg-white border-bottom px-3"
        style={{ height: "72px", flexShrink: 0 }}
      >
        <img
          className="logo"
          src={logo}
          alt="logo"
          style={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      <div className="mt-4">
        <div className="d-flex flex-column gap-2 m-2">
          <NavLink to="/home" className="p-2 text-decoration-none">
            <i className="bi bi-house-door-fill"></i> Home
          </NavLink>
          <NavLink to="/food-items" className="p-2 text-decoration-none">
            <i className="bi bi-cup-hot-fill me-2"></i>
            Food Items
          </NavLink>

          <NavLink to="/menus" className="p-2 text-decoration-none">
            <i className="bi bi-fork-knife me-2"></i>
            Menus
          </NavLink>

          <NavLink to="/my-cart" className="p-2 text-decoration-none">
            <i className="bi bi-card-list me-2"></i>
            My Cart
          </NavLink>

          <NavLink to="/my-orders" className="p-2 text-decoration-none">
            <i className="bi bi-people me-2"></i>
            My Orders
          </NavLink>

          <NavLink to="/profile" className="p-2 text-decoration-none">
            <i className="bi bi-person-lines-fill me-2"></i>
            Profile
          </NavLink>
        </div>
      </div>

      <button
        type="button"
        className="mt-auto p-3 bg-secondary text-white border-0 text-start"
        onClick={logout}
      >
        <i className="bi bi-box-arrow-right me-2"></i>
        Logout
      </button>
    </div>
  );
}

export default SideBar;
