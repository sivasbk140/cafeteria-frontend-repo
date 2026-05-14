import { formatCurrency } from "../../utils/orderHelpers.js";

function OrderInfo({ order }) {
  return (
    <div className="row g-3 mb-4">
      <div className="col-sm-6">
        <div className="text-muted small">Customer</div>
        <div className="fw-semibold">{order.userName || order.userId}</div>
      </div>
      <div className="col-sm-6">
        <div className="text-muted small">Phone</div>
        <div className="fw-semibold">{order.deliveryPhone || "-"}</div>
      </div>
      <div className="col-sm-6">
        <div className="text-muted small">Status</div>
        <span className="badge bg-warning-subtle text-warning-emphasis">
          {order.status}
        </span>
      </div>
      <div className="col-sm-6">
        <div className="text-muted small">Total</div>
        <div className="fw-semibold">{formatCurrency(order.totalPrice)}</div>
      </div>
      <div className="col-12">
        <div className="text-muted small">Delivery Address</div>
        <div className="fw-semibold">{order.deliveryAddress || "-"}</div>
      </div>
    </div>
  );
}

function OrderItems({ items = [] }) {
  return (
    <>
      <h6 className="fw-bold mb-2">Order Items</h6>
      <div className="table-responsive">
        <table className="table table-sm align-middle">
          <thead className="table-light">
            <tr>
              <th>Item</th>
              <th className="text-center">Qty</th>
              <th className="text-end">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={`${item.foodItemName}-${idx}`}>
                <td>{item.foodItemName}</td>
                <td className="text-center">{item.quantity}</td>
                <td className="text-end">{formatCurrency(item.totalPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function StaffSelector({
  staff,
  selectedStaff,
  selectedStaffId,
  onStaffChange,
  disabled,
}) {
  return (
    <div className="border rounded p-3 bg-body-tertiary">
      <label htmlFor="deliveryStaff" className="form-label fw-semibold">
        Delivery Staff
      </label>
      <select
        id="deliveryStaff"
        className="form-select mb-3"
        value={selectedStaffId}
        onChange={(e) => onStaffChange(e.target.value)}
        disabled={disabled}
      >
        <option value="">Select staff</option>
        {staff.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name || `Staff #${member.id}`}
          </option>
        ))}
      </select>

      {selectedStaff && (
        <div className="small">
          <div className="text-muted">Selected Staff</div>
          <div className="fw-semibold">{selectedStaff.name || "-"}</div>
          <div>{selectedStaff.email || "-"}</div>
          <div>{selectedStaff.phone || "-"}</div>
        </div>
      )}
    </div>
  );
}

function AssignDeliveryModal({
  assigning,
  loading,
  order,
  staff,
  selectedStaff,
  selectedStaffId,
  onAssign,
  onClose,
  onStaffChange,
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
                Assign Delivery Staff{" "}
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
                disabled={assigning}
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
                <div className="row g-4">
                  <div className="col-md-7">
                    <OrderInfo order={order} />
                    <OrderItems items={order.items} />
                  </div>
                  <div className="col-md-5">
                    <StaffSelector
                      staff={staff}
                      selectedStaff={selectedStaff}
                      selectedStaffId={selectedStaffId}
                      onStaffChange={onStaffChange}
                      disabled={assigning}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-light"
                onClick={onClose}
                disabled={assigning}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onAssign}
                disabled={!order || !selectedStaffId || assigning}
              >
                {assigning ? "Assigning..." : "Assign Staff"}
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

export default AssignDeliveryModal;
