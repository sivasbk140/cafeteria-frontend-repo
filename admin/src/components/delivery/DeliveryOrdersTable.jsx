import { formatCurrency } from "../../utils/orderHelpers.js";

function LoadingRow() {
  return (
    <tr>
      <td colSpan="6" className="text-center py-4">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </td>
    </tr>
  );
}

function DeliveryOrdersTable({
  orders,
  loading,
  hasStaff,
  onAssignClick,
}) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Status</th>
            <th>Total Amount</th>
            <th>Created On</th>
            <th className="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          {loading && <LoadingRow />}

          {!loading &&
            orders.map((order) => (
              <tr key={order.orderId}>
                <td>#{order.orderId}</td>
                <td>{order.userId}</td>
                <td>
                  <span className="badge bg-warning-subtle text-warning-emphasis">
                    {order.status}
                  </span>
                </td>
                <td>{formatCurrency(order.totalPrice)}</td>
                <td>{order.createdOn || "-"}</td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onAssignClick(order.orderId)}
                    disabled={!hasStaff}
                  >
                    <i className="bi bi-truck me-1"></i>
                    Assign Staff
                  </button>
                </td>
              </tr>
            ))}

          {!loading && !orders.length && (
            <tr>
              <td colSpan="6" className="text-center text-muted py-4">
                No orders are waiting for delivery staff assignment.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DeliveryOrdersTable;
