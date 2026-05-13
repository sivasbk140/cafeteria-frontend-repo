import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

function Header({ title }) {
  const { cartCount } = useCart();
  const { user } = useUser();

  return (
    <div
      className="d-flex align-items-center justify-content-between px-5 bg-white border-bottom"
      style={{ height: "72px", flexShrink: 0 }}
    >
      <h5 className="m-0 fw-bold">{title}</h5>
      <div className="d-flex align-items-center gap-3">
        <Link to="/my-cart" className="position-relative text-dark">
          <i className="bi bi-cart3 fs-4"></i>
          {cartCount > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success"
              style={{ fontSize: "0.65rem" }}
            >
              {cartCount}
            </span>
          )}
        </Link>
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-person-circle fs-4 text-secondary"></i>
          <span className="fw-semibold">{user.name}</span>
        </div>
      </div>
    </div>
  );
}

export default Header;
