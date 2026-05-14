import { useState } from "react";
import { useUser } from "../lib/UserContext.jsx";

function Profile() {
  const { user, updateUser } = useUser();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "ADMIN",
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
      role: form.role || user.role,
    });
    setSaved(true);
  };

  return (
    <div className="p-4">
      <div
        className="bg-body rounded shadow-sm border p-4 mx-auto"
        style={{ maxWidth: "680px" }}
      >
        <div className="d-flex align-items-center gap-3 mb-4">
          <div
            className="rounded-circle bg-primary-subtle text-primary-emphasis d-flex align-items-center justify-content-center"
            style={{ width: "56px", height: "56px" }}
          >
            <i className="bi bi-person-circle fs-3"></i>
          </div>
          <div>
            <h4 className="fw-bold mb-1">Admin Profile</h4>
            <div className="text-muted small">
              Manage your admin account details on this device.
            </div>
          </div>
        </div>

        {saved && (
          <div className="alert alert-success py-2">
            Profile details saved successfully.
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
  );
}

export default Profile;
