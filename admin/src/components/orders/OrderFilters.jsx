function OrderFilters({
  searchId,
  searchStatus,
  onSearch,
  onSearchIdChange,
  onStatusChange,
}) {
  return (
    <div className="d-flex gap-2 mb-3">
      <input
        type="number"
        className="form-control"
        placeholder="Enter Order ID"
        value={searchId}
        onChange={(e) => onSearchIdChange(e.target.value)}
        style={{ maxWidth: "200px" }}
      />
      <button className="btn btn-primary" onClick={onSearch}>
        Search
      </button>
      <select
        className="form-select"
        value={searchStatus}
        onChange={(e) => onStatusChange(e.target.value)}
        style={{ maxWidth: "250px" }}
      >
        <option value="ALL_ORDERS">All Orders</option>
        <option value="PLACED_ORDER">Placed</option>
        <option value="ORDER_CONFIRMED">Confirmed</option>
        <option value="ORDER_PREPARING">Preparing</option>
        <option value="ASSIGNED_DELIVERY_STAFF">Assigned</option>
        <option value="ORDER_DELIVERED">Delivered</option>
        <option value="ORDER_CANCELLED">Cancelled</option>
      </select>
    </div>
  );
}

export default OrderFilters;
