import { formatCurrency } from "../../utils/orderHelpers.js";

function OrdersTable({ orders, onCancel, onStatusChange, onView }) {
  return (
    <table className="table table-bordered table-hover align-middle">
      <thead className="table-light">
        <tr>
          <th>ID</th>
          <th>User</th>
          <th>Order Status</th>
          <th>Total Amount</th>
          <th>View</th>
          <th>Update Status</th>
          <th>Cancel</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.orderId}>
            <td>{order.orderId}</td>
            <td>{order.userId}</td>
            <td>{order.status}</td>
            <td>{formatCurrency(order.totalPrice)}</td>
            <td>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => onView(order.orderId)}
              >
                <i className="bi bi-eye me-1"></i>
                View
              </button>
            </td>
            <td className="p-2">
              <select
                className="form-select form-select-sm border-success text-success"
                style={{ width: "160px" }}
                onChange={(e) => {
                  onStatusChange(order.orderId, e.target.value);
                  e.target.value = "";
                }}
                defaultValue=""
              >
                <option value="" disabled>
                  Update
                </option>
                <option value="ORDER_CONFIRMED">Confirm</option>
                <option value="ORDER_PREPARING">Prepare</option>
              </select>
            </td>
            <td className="p-2">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onCancel(order.orderId)}
              >
                Cancel
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default OrdersTable;
