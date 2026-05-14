import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartPanel() {
  const { cart, cartCount, cartTotal, updateQuantity, removeFromCart } =
    useCart();
  const navigate = useNavigate();

  if (cartCount === 0) return null;

  return (
    <div
      className="bg-white border-start d-flex flex-column"
      style={{ width: "300px" }}
    >
      <div className="p-3 border-bottom">
        <h6 className="m-0 fw-bold">My Cart ({cartCount})</h6>
      </div>

      <div className="flex-grow-1 overflow-auto p-3">
        {cart.map((item) => (
          <div key={item.id} className="d-flex gap-2 mb-3 align-items-center">
            <div className="flex-grow-1">
              <div className="fw-semibold small">{item.name}</div>
              <div className="text-muted small">₹{item.price.toFixed(2)}</div>
              {item.maxQuantity != null &&
                item.quantity >= item.maxQuantity && (
                  <div className="text-warning small">Stock limit reached</div>
                )}
              <div className="d-flex align-items-center gap-2 mt-1">
                <button
                  className="btn btn-sm btn-outline-secondary py-0 px-2"
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  -
                </button>
                <span className="small">{item.quantity}</span>
                <button
                  className="btn btn-sm btn-outline-secondary py-0 px-2"
                  onClick={() => updateQuantity(item.id, 1)}
                  disabled={
                    item.maxQuantity != null &&
                    item.quantity >= item.maxQuantity
                  }
                >
                  +
                </button>
                <button
                  className="btn btn-sm btn-link text-danger p-0 ms-auto"
                  onClick={() => removeFromCart(item.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-top">
        <div className="d-flex justify-content-between fw-bold mb-2">
          <span>Total</span>
          <span>₹{cartTotal.toFixed(2)}</span>
        </div>
        <button
          className="btn btn-success w-100"
          onClick={() => navigate("/my-cart")}
        >
          View Order
        </button>
      </div>
    </div>
  );
}

export default CartPanel;
