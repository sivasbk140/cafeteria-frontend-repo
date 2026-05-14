import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext.jsx";

function Header({ title }) {
  const { user } = useUser();

  return (
    <div
      className="d-flex align-items-center justify-content-between px-4 bg-body border-bottom"
      style={{ height: "72px", flexShrink: 0 }}
    >
      <h5 className="m-0 fw-bold">{title}</h5>
      <Link
        to="/profile"
        className="d-flex align-items-center gap-2 text-decoration-none text-body"
      >
        <i className="bi bi-person-circle fs-4 text-secondary"></i>
        <span className="fw-semibold">{user?.name || "Delivery Staff"}</span>
      </Link>
    </div>
  );
}

export default Header;
