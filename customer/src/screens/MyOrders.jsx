import { useState } from "react";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";

const STATUS_STEPS = ["Placed", "Preparing", "Out for Delivery", "Delivered"];

const statusBadge = (status) => {
  switch (status) {
    case "Order Cancelled":
    case "Cancelled":
      return "bg-danger-subtle text-danger";
    case "Delivered":
      return "bg-success-subtle text-success";
    case "Out for Delivery":
      return "bg-info-subtle text-info-emphasis";
    case "Preparing":
      return "bg-primary-subtle text-primary";
    case "Placed":
    case "Upcoming":
      return "bg-warning-subtle text-warning-emphasis";
    default:
      return "bg-secondary-subtle text-secondary-emphasis";
  }
};

const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function OrderTimeline({ status }) {
  if (["Order Cancelled", "Cancelled"].includes(status)) {
    return (
      <div className="small text-danger fw-semibold">
        <i className="bi bi-x-circle me-1"></i>Order cancelled
      </div>
    );
  }

  const activeIndex = Math.max(STATUS_STEPS.indexOf(status), 0);

  return (
    <div className="d-flex flex-wrap gap-2 mt-2">
      {STATUS_STEPS.map((step, index) => {
        const active = index <= activeIndex;
        return (
          <span
            key={step}
            className={`badge rounded-pill ${
              active ? "bg-success" : "bg-secondary-subtle text-secondary"
            }`}
          >
            {step}
          </span>
        );
      })}
    </div>
  );
}

function MyOrders() {
  const {
    orders,
    ordersLoading,
    ordersError,
    cancelOrder,
    canCancelOrder,
    getOrderDetail,
    syncOrders,
  } = useCart();

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.placedAt) - new Date(a.placedAt),
  );

  const openDetails = async (order) => {
    setSelectedOrder(order);
    setDetailError("");

    if (!order.orderId) return;

    setDetailLoading(true);
    try {
      const detail = await getOrderDetail(order.orderId);
      setSelectedOrder(detail);
    } catch (err) {
      console.error(err);
      setDetailError(
        err.response?.data?.message ||
          err.response?.data?.details?.[0] ||
          "Unable to load full order details.",
      );
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column flex-grow-1 overflow-hidden">
      <Header title="My Orders" />

      <div className="flex-grow-1 overflow-auto p-4 bg-light">
        <div
          className="bg-white rounded shadow-sm p-4 mx-auto"
          style={{ maxWidth: "920px" }}
        >
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="fw-bold m-0">Order History</h5>
              <span className="text-muted small">
                {sortedOrders.length} order
                {sortedOrders.length === 1 ? "" : "s"}
              </span>
            </div>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={syncOrders}
              disabled={ordersLoading}
            >
              {ordersLoading ? "Syncing..." : "Sync Orders"}
            </button>
          </div>

          {ordersError && (
            <div className="alert alert-warning py-2">{ordersError}</div>
          )}

          {sortedOrders.length === 0 ? (
            <div className="text-center text-muted py-5">
              <i className="bi bi-receipt display-4"></i>
              <p className="mt-3 mb-0">You haven't placed any orders yet.</p>
            </div>
          ) : (
            sortedOrders.map((order) => {
              const cancellable = canCancelOrder(order);

              return (
                <div
                  key={order.orderId}
                  className="border rounded p-3 mb-3 d-flex justify-content-between align-items-start"
                >
                  <div>
                    <div className="fw-bold mb-1">Order #{order.orderId}</div>
                    <div className="small text-muted">
                      {formatDate(order.placedAt)}
                      {order.deliverySlot ? `, ${order.deliverySlot}` : ""}
                    </div>
                    {order.deliveryLocation && (
                      <div className="small text-muted">
                        {order.deliveryLocation}
                      </div>
                    )}
                    <div className="small fw-semibold mt-1">
                      Total: ₹{Number(order.total).toFixed(2)}
                    </div>
                    <OrderTimeline status={order.status} />
                  </div>
                  <div className="text-end d-flex flex-column align-items-end gap-2">
                    <span
                      className={`badge ${statusBadge(order.status)} px-3 py-2`}
                    >
                      {order.status}
                    </span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => openDetails(order)}
                    >
                      View Details
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => cancelOrder(order.orderId)}
                      disabled={!cancellable}
                      title={
                        cancellable
                          ? "Cancel this order"
                          : "Only placed orders can be cancelled."
                      }
                    >
                      Cancel Order
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {selectedOrder && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ background: "rgba(0, 0, 0, 0.35)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <div>
                  <h5 className="modal-title">
                    Order #{selectedOrder.orderId}
                  </h5>
                  <span className={`badge ${statusBadge(selectedOrder.status)}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedOrder(null)}
                ></button>
              </div>
              <div className="modal-body">
                {detailLoading ? (
                  <div className="text-center text-muted py-4">
                    Loading order details...
                  </div>
                ) : (
                  <>
                    {detailError && (
                      <div className="alert alert-warning py-2">
                        {detailError}
                      </div>
                    )}
                    <OrderTimeline status={selectedOrder.status} />
                    <div className="row g-3 mt-2">
                      <div className="col-md-6">
                        <div className="small text-muted">Delivery Address</div>
                        <div className="fw-semibold">
                          {selectedOrder.deliveryLocation || "Not available"}
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="small text-muted">Delivery Date</div>
                        <div className="fw-semibold">
                          {selectedOrder.deliveryDay || "Not available"}
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="small text-muted">Delivery Slot</div>
                        <div className="fw-semibold">
                          {selectedOrder.deliverySlot || "Not available"}
                        </div>
                      </div>
                    </div>

                    <div className="table-responsive mt-4">
                      <table className="table align-middle">
                        <thead className="table-light">
                          <tr>
                            <th>Item</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(selectedOrder.items || []).map((item) => (
                            <tr key={`${item.name}-${item.quantity}`}>
                              <td>{item.name}</td>
                              <td>{item.quantity}</td>
                              <td>₹{Number(item.price).toFixed(2)}</td>
                              <td>
                                ₹
                                {Number(
                                  item.totalPrice || item.price * item.quantity,
                                ).toFixed(2)}
                              </td>
                            </tr>
                          ))}
                          <tr>
                            <td colSpan="3" className="text-end fw-bold">
                              Total
                            </td>
                            <td className="fw-bold">
                              ₹{Number(selectedOrder.total).toFixed(2)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyOrders;
