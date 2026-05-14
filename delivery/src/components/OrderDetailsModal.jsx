import { formatCurrency, formatDate } from "../utils/helpers.js";

function OrderDetailsModal({
  delivering,
  loading,
  order,
  onClose,
  onMarkDelivered,
}) {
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
                disabled={delivering}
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
                    <div className="col-md-4">
                      <div className="text-muted small">Order ID</div>
                      <div className="fw-semibold mb-3">#{order.orderId}</div>
                      <div className="text-muted small">Status</div>
                      <div className="mb-3">
                        <span className="badge bg-info-subtle text-info-emphasis">
                          {order.status}
                        </span>
                      </div>
                      <div className="text-muted small">Order Date</div>
                      <div className="fw-semibold">
                        {formatDate(order.createdOn)}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <h6 className="fw-bold mb-3">Customer</h6>
                      <div className="text-muted small">Name</div>
                      <div className="fw-semibold mb-3">
                        {order.userName || "-"}
                      </div>
                      <div className="text-muted small">Delivery Name</div>
                      <div className="fw-semibold mb-3">
                        {order.deliveryName || "-"}
                      </div>
                      <div className="text-muted small">Phone</div>
                      <div className="fw-semibold">
                        {order.deliveryPhone || "-"}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <h6 className="fw-bold mb-3">Delivery</h6>
                      <div className="text-muted small">Address</div>
                      <div className="fw-semibold">
                        {order.deliveryAddress || "-"}
                      </div>
                    </div>
                  </div>

                  <hr className="my-4" />
                  <h6 className="fw-bold mb-3">Order Items</h6>
                  <div className="table-responsive">
                    <table className="table align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>Food Item</th>
                          <th className="text-center">Qty</th>
                          <th className="text-end">Price</th>
                          <th className="text-end">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(order.items || []).map((item, idx) => (
                          <tr key={`${item.foodItemName}-${idx}`}>
                            <td>{item.foodItemName}</td>
                            <td className="text-center">{item.quantity}</td>
                            <td className="text-end">
                              {formatCurrency(item.price)}
                            </td>
                            <td className="text-end">
                              {formatCurrency(item.totalPrice)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan="3" className="text-end fw-bold">
                            Total
                          </td>
                          <td className="text-end fw-bold">
                            {formatCurrency(order.totalPrice)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-light"
                onClick={onClose}
                disabled={delivering}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-success"
                onClick={onMarkDelivered}
                disabled={!order || delivering}
              >
                {delivering ? "Updating..." : "Mark Delivered"}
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
