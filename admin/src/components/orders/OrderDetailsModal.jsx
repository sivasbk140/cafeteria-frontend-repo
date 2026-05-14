import { formatCurrency, formatDate } from "../../utils/orderHelpers.js";

function OrderSummary({ order }) {
  return (
    <div className="col-md-4">
      <div className="text-muted small">Order ID</div>
      <div className="fw-semibold mb-3">#{order.orderId}</div>

      <div className="text-muted small">Status</div>
      <div className="mb-3">
        <span className="badge bg-info-subtle text-info-emphasis text-uppercase">
          {order.status}
        </span>
      </div>

      <div className="text-muted small">Total Price</div>
      <div className="fw-semibold mb-3">
        {formatCurrency(order.totalPrice)}
      </div>

      <div className="text-muted small">Order Date</div>
      <div className="fw-semibold">{formatDate(order.createdOn)}</div>
    </div>
  );
}

function CustomerDetails({ order }) {
  return (
    <div className="col-md-4">
      <h6 className="fw-bold mb-3">Customer Details</h6>
      <div className="text-muted small">User ID</div>
      <div className="fw-semibold mb-3">{order.userId}</div>

      <div className="text-muted small">User Name</div>
      <div className="fw-semibold mb-3">{order.userName || "-"}</div>

      <div className="text-muted small">Phone</div>
      <div className="fw-semibold">{order.deliveryPhone || "-"}</div>
    </div>
  );
}

function DeliveryDetails({ order }) {
  return (
    <div className="col-md-4">
      <h6 className="fw-bold mb-3">Delivery Details</h6>
      <div className="text-muted small">Delivery Name</div>
      <div className="fw-semibold mb-3">{order.deliveryName || "-"}</div>

      <div className="text-muted small">Delivery Phone</div>
      <div className="fw-semibold mb-3">{order.deliveryPhone || "-"}</div>

      <div className="text-muted small">Delivery Address</div>
      <div className="fw-semibold">{order.deliveryAddress || "-"}</div>
    </div>
  );
}

function ItemsTable({ order }) {
  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead className="table-light">
          <tr>
            <th style={{ width: "5%" }}>#</th>
            <th>Food Item</th>
            <th className="text-end">Price</th>
            <th className="text-center">Quantity</th>
            <th className="text-end">Total</th>
          </tr>
        </thead>
        <tbody>
          {(order.items || []).map((item, idx) => (
            <tr key={`${item.foodItemName}-${idx}`}>
              <td>{idx + 1}</td>
              <td>{item.foodItemName}</td>
              <td className="text-end">{formatCurrency(item.price)}</td>
              <td className="text-center">{item.quantity}</td>
              <td className="text-end">{formatCurrency(item.totalPrice)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="4" className="text-end text-muted">
              Subtotal
            </td>
            <td className="text-end">{formatCurrency(order.totalPrice)}</td>
          </tr>
          <tr>
            <td colSpan="4" className="text-end text-muted">
              Delivery Charge
            </td>
            <td className="text-end">{formatCurrency(0)}</td>
          </tr>
          <tr>
            <td colSpan="4" className="text-end fw-bold fs-6">
              Total Amount
            </td>
            <td className="text-end fw-bold fs-6">
              {formatCurrency(order.totalPrice)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function OrderDetailsModal({ loading, order, onClose }) {
  if (!loading && !order) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        style={{ zIndex: 1055 }}
      >
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow">
            <div className="modal-header">
              <h5 className="modal-title fw-bold">
                Order Details{" "}
                {order && (
                  <span className="text-muted fw-normal">
                    - #{order.orderId}
                  </span>
                )}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
              ></button>
            </div>

            <div className="modal-body">
              {loading && (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}

              {!loading && order && (
                <>
                  <div className="row g-4">
                    <OrderSummary order={order} />
                    <CustomerDetails order={order} />
                    <DeliveryDetails order={order} />
                  </div>

                  <hr className="my-4" />
                  <h6 className="fw-bold mb-3">Order Items</h6>
                  <ItemsTable order={order} />
                </>
              )}
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-light" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.print()}
                disabled={!order}
              >
                <i className="bi bi-printer me-1"></i>
                Print Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal-backdrop fade show"
        onClick={onClose}
        style={{ zIndex: 1050 }}
      ></div>
    </>
  );
}

export default OrderDetailsModal;
