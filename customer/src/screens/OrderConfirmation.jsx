import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useUser } from "../context/UserContext";

function OrderConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const order = state?.order;

  if (!order) {
    return (
      <div className="d-flex flex-column flex-grow-1">
        <Header title="Order Confirmation" />
        <div className="p-5 text-center">
          <p className="text-muted">No order to display.</p>
          <button
            className="btn btn-success"
            onClick={() => navigate("/food-items")}
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <div className="d-flex flex-column flex-grow-1 overflow-hidden">
      <Header title="Order Confirmation" />

      <div className="flex-grow-1 overflow-auto p-4 bg-light">
        <div
          className="bg-white rounded shadow-sm p-4 mx-auto"
          style={{ maxWidth: "560px" }}
        >
          <div className="d-flex align-items-center mb-3">
            <i className="bi bi-envelope-check fs-3 text-success me-2"></i>
            <h6 className="m-0 fw-bold">Order Confirmation Email (to User)</h6>
            <i className="bi bi-check-circle-fill text-success ms-auto fs-4"></i>
          </div>
          <hr />

          <h5 className="text-success fw-bold">breeze</h5>
          <p className="mb-1">Hi {user.name},</p>
          <p className="mb-3">Your order has been placed successfully!</p>

          <div className="small">
            <div className="mb-1">
              <strong>Order ID:</strong> {order.orderId}
            </div>
            <div className="mb-1">
              <strong>Date:</strong> {formatDate(order.deliveryDay)}
            </div>
            <div className="mb-1">
              <strong>Delivery:</strong> {order.deliveryLocation}
            </div>
            <div className="mb-1">
              <strong>Time:</strong> {order.deliverySlot}
            </div>
            <div className="mb-1">
              <strong>Status:</strong> {order.status}
            </div>
            <div className="mb-3">
              <strong>Total Amount:</strong> ₹{order.total.toFixed(2)}
            </div>
          </div>

          {order.offline && (
            <div className="alert alert-warning py-2 small">
              Order saved locally because the backend order endpoint did not
              respond.
            </div>
          )}

          <p className="text-muted small">
            Thank you for ordering with Breeze!
          </p>

          <div className="d-flex gap-2 mt-4">
            <button
              className="btn btn-outline-secondary flex-grow-1"
              onClick={() => navigate("/food-items")}
            >
              Back to Menu
            </button>
            <button
              className="btn btn-success flex-grow-1"
              onClick={() => navigate("/my-orders")}
            >
              View My Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
