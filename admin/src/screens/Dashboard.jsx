function Dashboard() {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{ minHeight: "calc(100vh - 80px)" }}
    >
      <i
        className="bi bi-cone-striped text-warning mb-3"
        style={{ fontSize: "5rem" }}
      ></i>
      <h2
        className="fw-bold mb-2"
        style={{ color: "var(--bs-emphasis-color)" }}
      >
        Page is under construction
      </h2>
      <p className="mb-0" style={{ color: "var(--bs-secondary-color)" }}>
        We're working on it. Please check back soon.
      </p>
    </div>
  );
}

export default Dashboard;
