import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { useUser } from "../context/UserContext.jsx";

function SideBar() {
  const { logout } = useUser();

  return (
    <div
      className="d-flex flex-column bg-body-secondary border-end"
      style={{ width: "250px", height: "100vh", flexShrink: 0 }}
    >
      <div
        className="d-flex align-items-center justify-content-center bg-body border-bottom px-3"
        style={{ height: "72px", flexShrink: 0 }}
      >
        <img
          src={logo}
          alt="The Breeze"
          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
        />
      </div>

      <div className="d-flex flex-column gap-2 m-2 mt-4">
        <NavLink to="/orders" className="sidebar-item p-2">
          <i className="bi bi-truck me-2"></i>
          Assigned Orders
        </NavLink>
        <NavLink to="/profile" className="sidebar-item p-2">
          <i className="bi bi-person-circle me-2"></i>
          Profile
        </NavLink>
      </div>

      <button
        type="button"
        className="mt-auto p-3 btn btn-secondary border-0 text-start"
        onClick={logout}
      >
        <i className="bi bi-box-arrow-right me-2"></i>
        Logout
      </button>
    </div>
  );
}

export default SideBar;
