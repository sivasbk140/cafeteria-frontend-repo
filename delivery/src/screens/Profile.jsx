import { useState } from "react";
import Header from "../components/Header.jsx";
import { useUser } from "../context/UserContext.jsx";

function Profile() {
  const { user, updateUser } = useUser();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "DELIVERY_STAFF",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({
      name: form.name.trim() || user.name,
      email: form.email.trim() || user.email,
      phone: form.phone.trim(),
      role: form.role,
    });
    setSaved(true);
  };

  return (
    <div className="d-flex flex-column flex-grow-1 overflow-hidden">
      <Header title="Profile" />
      <div className="flex-grow-1 overflow-auto p-4 bg-light">
        <div
          className="bg-white rounded shadow-sm p-4 mx-auto"
          style={{ maxWidth: "640px" }}
        >
          <h5 className="fw-bold mb-3">Account Details</h5>
          {saved && (
            <div className="alert alert-success py-2">
              Profile details saved on this device.
            </div>
          )}
          <form onSubmit={handleSave}>
            <div className="mb-3">
              <label className="form-label small text-muted">Name</label>
              <input
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label small text-muted">Email</label>
              <input
                name="email"
                type="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label small text-muted">Phone</label>
              <input
                name="phone"
                className="form-control"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="form-label small text-muted">Role</label>
              <input
                name="role"
                className="form-control"
                value={form.role}
                onChange={handleChange}
                readOnly
              />
            </div>
            <button className="btn btn-success px-4">Save Profile</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
