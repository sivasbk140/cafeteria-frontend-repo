function Admindelivery() {
  return (
    <div>
      <div className="container mt-4 start-50 ">
        <h2>Assign Delivery Staff to Orders</h2>
        <div className="card mt-4">
          <div className="card-body">
            <h5 className="card-title fw-bold">Order #12345</h5>
            <hr></hr>
            <p className="card-text">Customer: John Doe</p>
            <p className="card-text">Address: 123 Main St, Cityville</p>
            <p className="card-text">Items: 3 - $ 450</p>
            <div className="mb-3">
              <label htmlFor="deliveryStaff" className="form-label">
                Assign Delivery Staff
              </label>
              <select className="form-select" id="deliveryStaff">
                <option value="">Select staff</option>
                <option value="staff1">Alice Smith</option>
                <option value="staff2">Bob Johnson</option>
                <option value="staff3">Charlie Brown</option>
              </select>
            </div>
            <button className="btn btn-primary">Assign</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admindelivery;
