import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";

function MyCart() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column flex-grow-1 overflow-hidden">
      <Header title="My Order" />

      <div className="flex-grow-1 overflow-auto p-4 bg-light">
        <div
          className="bg-white rounded shadow-sm p-4 mx-auto"
          style={{ maxWidth: "800px" }}
        >
          <div className="d-flex align-items-center mb-3">
            <button
              className="btn btn-link text-dark p-0 me-3"
              onClick={() => navigate(-1)}
            >
              <i className="bi bi-arrow-left fs-5"></i>
            </button>
            <h5 className="m-0 fw-bold">My Cart</h5>
          </div>

          {cart.length === 0 ? (
            <div className="text-center text-muted py-5">
              Your cart is empty.
            </div>
          ) : (
            <>
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td className="fw-semibold">{item.name}</td>
                      <td>₹{item.price.toFixed(2)}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary py-0 px-2"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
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
                        </div>
                        {item.maxQuantity != null &&
                          item.quantity >= item.maxQuantity && (
                            <div className="text-warning small mt-1">
                              Only {item.maxQuantity} available
                            </div>
                          )}
                      </td>
                      <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-link text-danger p-0"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="3" className="text-end fw-bold">
                      Total
                    </td>
                    <td className="fw-bold">₹{cartTotal.toFixed(2)}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>

              <div className="d-flex justify-content-between mt-4">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => navigate(-1)}
                >
                  Continue Ordering
                </button>
                <button
                  className="btn btn-success px-4"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyCart;
