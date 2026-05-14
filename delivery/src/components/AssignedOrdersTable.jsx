import { formatCurrency, formatDate } from "../utils/helpers.js";

function AssignedOrdersTable({ loading, orders, onView }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Status</th>
            <th>Total</th>
            <th>Created On</th>
            <th className="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan="6" className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </td>
            </tr>
          )}

          {!loading &&
            orders.map((order) => (
              <tr key={order.orderId}>
                <td>#{order.orderId}</td>
                <td>{order.userId}</td>
                <td>
                  <span className="badge bg-info-subtle text-info-emphasis">
                    {order.status}
                  </span>
                </td>
                <td>{formatCurrency(order.totalPrice)}</td>
                <td>{formatDate(order.createdOn)}</td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onView(order.orderId)}
                  >
                    <i className="bi bi-eye me-1"></i>
                    View
                  </button>
                </td>
              </tr>
            ))}

          {!loading && !orders.length && (
            <tr>
              <td colSpan="6" className="text-center text-muted py-4">
                No assigned orders right now.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AssignedOrdersTable;
