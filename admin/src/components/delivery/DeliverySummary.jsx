function SummaryTile({ label, value }) {
  return (
    <div className="col-md-4">
      <div className="border rounded bg-body p-3 h-100">
        <div className="text-muted small">{label}</div>
        <div className="fs-5 fw-bold text-uppercase">{value}</div>
      </div>
    </div>
  );
}

function DeliverySummary({ ordersCount, staffCount, nextStatus }) {
  return (
    <div className="row g-3 mb-4">
      <SummaryTile label="Preparing Orders" value={ordersCount} />
      <SummaryTile label="Delivery Staff" value={staffCount} />
      <SummaryTile label="Next Status" value={nextStatus} />
    </div>
  );
}

export default DeliverySummary;
