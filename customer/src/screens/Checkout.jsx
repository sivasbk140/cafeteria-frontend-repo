import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[6-9]\d{9}$/;

function Checkout() {
  const { cartTotal, placeOrder, cart } = useCart();
  const { user, updateUser } = useUser();
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    deliveryLocation: user.defaultAddress || "",
    email: user.email || "",
    phone: user.phone || "",
    deliveryDay: today,
    deliverySlot: "BREAKFAST_08_00_AM_TO_08_30_AM",
  });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setSubmitError("");
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.deliveryLocation.trim()) {
      nextErrors.deliveryLocation = "Delivery location is required.";
    }

    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!phonePattern.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid 10 digit Indian phone number.";
    }

    if (form.deliveryDay < today) {
      nextErrors.deliveryDay = "Delivery date cannot be in the past.";
    }

    if (!form.deliverySlot) {
      nextErrors.deliverySlot = "Choose a delivery slot.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleConfirm = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!validate()) return;

    setPlacing(true);
    try {
      updateUser({ email: form.email.trim(), phone: form.phone.trim() });
      const order = await placeOrder({
        ...form,
        deliveryLocation: form.deliveryLocation.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      });

      localStorage.setItem("refreshMenus", "true");
      navigate("/order-confirmation", { state: { order } });
    } catch (err) {
      console.error(err);
      setSubmitError(
        err.response?.data?.message ||
          "Unable to place order. Please try again.",
      );
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="d-flex flex-column flex-grow-1 overflow-hidden">
      <Header title="Order Details" />

      <div className="flex-grow-1 overflow-auto p-4 bg-light">
        <div
          className="bg-white rounded shadow-sm p-4 mx-auto"
          style={{ maxWidth: "600px" }}
        >
          <div className="d-flex align-items-center mb-4">
            <button
              className="btn btn-link text-dark p-0 me-3"
              onClick={() => navigate(-1)}
            >
              <i className="bi bi-arrow-left fs-5"></i>
            </button>
            <h5 className="m-0 fw-bold">Order Details</h5>
          </div>

          {submitError && (
            <div className="alert alert-danger py-2">{submitError}</div>
          )}

          <div className="mb-3">
            <label className="form-label small text-muted">
              Delivery Location
            </label>
            <input
              type="text"
              name="deliveryLocation"
              className={`form-control ${
                errors.deliveryLocation ? "is-invalid" : ""
              }`}
              placeholder="Block A, Room 101"
              value={form.deliveryLocation}
              onChange={handleChange}
            />
            {errors.deliveryLocation && (
              <div className="invalid-feedback">{errors.deliveryLocation}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Email Address</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="john.doe@email.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              placeholder="9876543210"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && (
              <div className="invalid-feedback">{errors.phone}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">
              Day of Delivery
            </label>
            <input
              type="date"
              name="deliveryDay"
              className={`form-control ${
                errors.deliveryDay ? "is-invalid" : ""
              }`}
              min={today}
              value={form.deliveryDay}
              onChange={handleChange}
            />
            {errors.deliveryDay && (
              <div className="invalid-feedback">{errors.deliveryDay}</div>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label small text-muted">
              Time of Delivery
            </label>
            <select
              name="deliverySlot"
              className={`form-select ${
                errors.deliverySlot ? "is-invalid" : ""
              }`}
              value={form.deliverySlot}
              onChange={handleChange}
            >
              <option value="BREAKFAST_08_00_AM_TO_08_30_AM">
                Breakfast - 8:00 AM to 8:30 AM
              </option>
              <option value="BREAKFAST_08_30_AM_TO_09_00_AM">
                Breakfast - 8:30 AM to 9:00 AM
              </option>
              <option value="LUNCH_12_00_PM_TO_12_30_PM">
                Lunch - 12:00 PM to 12:30 PM
              </option>
              <option value="LUNCH_12_30_PM_TO_01_00_PM">
                Lunch - 12:30 PM to 1:00 PM
              </option>
              <option value="DINNER_07_00_PM_TO_07_30_PM">
                Dinner - 7:00 PM to 7:30 PM
              </option>
              <option value="DINNER_07_30_PM_TO_08_00_PM">
                Dinner - 7:30 PM to 8:00 PM
              </option>
            </select>
            {errors.deliverySlot && (
              <div className="invalid-feedback">{errors.deliverySlot}</div>
            )}
          </div>

          <div className="d-flex justify-content-between fw-bold mb-3">
            <span>Total</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>

          <button
            className="btn btn-success w-100 py-2 fw-semibold"
            onClick={handleConfirm}
            disabled={placing}
          >
            {placing ? "Placing Order..." : "Confirm Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
