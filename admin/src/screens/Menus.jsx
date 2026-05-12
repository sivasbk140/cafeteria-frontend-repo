import { useEffect, useState } from "react";
import {
  getMenus,
  createMenu,
  updateMenu,
  deleteMenu,
  getMenusByDay,
} from "../services/menuApi.js";
import { getFoodItems } from "../services/foodApi.js";

const CATEGORY_OPTIONS = ["BREAKFAST", "LUNCH", "DINNER"];
const DAY_OPTIONS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const EMPTY_FORM = {
  category: "",
  menuDay: "",
  itemIds: [],
};

const categoryBadge = (cat) => {
  switch (cat) {
    case "BREAKFAST":
      return "bg-warning text-dark";
    case "LUNCH":
      return "bg-success";
    case "DINNER":
      return "bg-primary";
    default:
      return "bg-secondary";
  }
};

const titleCase = (str) => str.charAt(0) + str.slice(1).toUpperCase();

export default function Menus() {
  const [menus, setMenus] = useState([]);
  const [foods, setFoods] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [deletingId, setDeletingId] = useState(null);
  const [foodFilter, setFoodFilter] = useState("");
  const [searchDay, setSearchDay] = useState("");

  useEffect(() => {
    getMenus()
      .then((res) => setMenus(res.data || []))
      .catch((err) => console.error(err));
    getFoodItems()
      .then((res) => setFoods(res.data || []))
      .catch((err) => console.error(err));
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setFoodFilter("");
    setShowModal(true);
  };

  const openEditModal = (menu) => {
    setEditingId(menu.id);
    setForm({
      category: menu.category ?? "",
      menuDay: menu.menuDay ?? "",
      itemIds: (menu.items || [])
        .map((it) => it.foodItemId ?? it.foodItemId)
        .filter((id) => id != null),
    });
    setErrors({});
    setFoodFilter("");
    setShowModal(true);
  };
  const handleViewByDay = (day) => {
    if (!day) {
      getMenus()
        .then((res) => setMenus(res.data || []))
        .catch((err) => console.error(err));
    } else {
      getMenusByDay(day)
        .then((res) => {
          const data = res.data;

          // 🔥 Force empty if no valid result
          if (!data || data.length === 0) {
            setMenus([]); // show "No menus yet"
          } else {
            setMenus(data);
          }
        })
        .catch((err) => {
          console.error(err);
          setMenus([]); // also fallback
        });
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const toggleItem = (id) => {
    setForm((prev) => {
      const has = prev.itemIds.includes(id);
      return {
        ...prev,
        itemIds: has
          ? prev.itemIds.filter((x) => x !== id)
          : [...prev.itemIds, id],
      };
    });
  };

  const removeItem = (id) => {
    setForm((prev) => ({
      ...prev,
      itemIds: prev.itemIds.filter((x) => x !== id),
    }));
  };

  const validate = () => {
    const next = {};
    if (!form.category) next.category = "Category is required";
    if (!form.menuDay) next.menuDay = "Day is required";
    if (!form.itemIds.length) next.itemIds = "Select at least one food item";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      category: form.category,
      menuDay: form.menuDay,
      foodItemIds: form.itemIds,
    };

    setSubmitting(true);
    const request = editingId
      ? updateMenu(editingId, payload)
      : createMenu(payload);

    request
      .then((res) => {
        const saved = res.data;
        setMenus((prev) =>
          editingId
            ? prev.map((m) => (m.id === editingId ? saved : m))
            : [...prev, saved],
        );
        closeModal();
      })
      .catch((err) => {
        console.error(err);
        alert(editingId ? "Failed to update menu" : "Failed to create menu");
      })
      .finally(() => setSubmitting(false));
  };

  const handleDelete = (menu) => {
    if (
      !window.confirm(
        `Delete ${titleCase(menu.category)} menu for ${titleCase(menu.menuDay)}?`,
      )
    )
      return;
    setDeletingId(menu.id);
    deleteMenu(menu.id)
      .then(() => {
        setMenus((prev) => prev.filter((m) => m.id !== menu.id));
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to delete menu");
      })
      .finally(() => setDeletingId(null));
  };

  const selectedFoods = foods.filter((f) => form.itemIds.includes(f.id));
  const filteredFoods = foods.filter((f) =>
    f.name?.toLowerCase().includes(foodFilter.toLowerCase()),
  );

  return (
    <div className="p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h4 className="fw-bold mb-1">Menus</h4>
          <div>
            {" "}
            <select
              className="form-select"
              value={searchDay}
              onChange={(e) => {
                setSearchDay(e.target.value);
                handleViewByDay(e.target.value);
              }}
              style={{ maxWidth: "250px" }}
            >
              <option value="">View all menu</option>
              <option value="MONDAY">MONDAY</option>
              <option value="TUESDAY">TUESDAY</option>
              <option value="WEDNESDAY">WEDNESDAY</option>
              <option value="THURSDAY">THURSDAY</option>
              <option value="FRIDAY">FRIDAY</option>
              <option value="SATURDAY">SATURDAY</option>
              <option value="SUNDAY">SUNDAY</option>
            </select>
          </div>
          <small className="text-muted">
            Plan your weekly menu by day and meal time.
          </small>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <i className="bi bi-plus-lg me-1"></i> Create New Menu
        </button>
      </div>

      {menus.length === 0 ? (
        <div className="text-center p-5 bg-body-secondary rounded-4">
          <i className="bi bi-journal-text display-4 text-muted"></i>
          <p className="mt-3 mb-1 fw-semibold">No menus yet</p>
          <small className="text-muted">
            Click "Create New Menu" to plan your first menu.
          </small>
        </div>
      ) : (
        <div className="row g-3">
          {menus.map((menu) => (
            <div className="col-md-6 col-lg-4" key={menu.id}>
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <span
                        className={`badge ${categoryBadge(menu.category)} fw-bold`}
                      >
                        {menu.menuDay} - {menu.category}
                      </span>
                    </div>
                    <span className="text-muted small">
                      {(menu.items || []).length} items
                    </span>
                  </div>

                  <hr />

                  <div className="mb-3" style={{ minHeight: "80px" }}>
                    {(menu.items || []).length === 0 ? (
                      <small className="text-muted fst-italic">
                        No items added.
                      </small>
                    ) : (
                      <ul className="list-unstyled mb-0 small">
                        {(menu.items || []).map((it) => (
                          <li key={it.id} className="mb-1">
                            <i className="bi bi-dot"></i>
                            {it.foodItemName}
                            {it.foodItemPrice != null && (
                              <span className="text-muted ms-1">
                                — ₹{it.foodItemPrice}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-primary flex-fill"
                      onClick={() => openEditModal(menu)}
                    >
                      <i className="bi bi-pencil-square me-1"></i> Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger flex-fill"
                      onClick={() => handleDelete(menu)}
                      disabled={deletingId === menu.id}
                    >
                      {deletingId === menu.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Deleting
                        </>
                      ) : (
                        <>
                          <i className="bi bi-trash me-1"></i> Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            style={{ zIndex: 1055 }}
          >
            <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
              <div className="modal-content border-0 shadow rounded-4">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header border-0 pb-0">
                    <h5 className="modal-title fw-bold">
                      {editingId ? "Edit Menu" : "Create New Menu"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      aria-label="Close"
                      onClick={closeModal}
                    ></button>
                  </div>

                  <div className="modal-body pt-2">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">
                          Category <span className="text-danger">*</span>
                        </label>
                        <select
                          className={`form-select ${errors.category ? "is-invalid" : ""}`}
                          value={form.category}
                          onChange={handleChange("category")}
                        >
                          <option value="">Select category</option>
                          {CATEGORY_OPTIONS.map((c) => (
                            <option key={c} value={c}>
                              {titleCase(c)}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <div className="invalid-feedback">
                            {errors.category}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Day <span className="text-danger">*</span>
                        </label>
                        <select
                          className={`form-select ${errors.menuDay ? "is-invalid" : ""}`}
                          value={form.menuDay}
                          onChange={handleChange("menuDay")}
                        >
                          <option value="">Select day</option>
                          {DAY_OPTIONS.map((d) => (
                            <option key={d} value={d}>
                              {titleCase(d)}
                            </option>
                          ))}
                        </select>
                        {errors.menuDay && (
                          <div className="invalid-feedback">
                            {errors.menuDay}
                          </div>
                        )}
                      </div>

                      <div className="col-12">
                        <label className="form-label d-flex justify-content-between align-items-center">
                          <span>
                            Menu Items <span className="text-danger">*</span>
                          </span>
                          <span className="badge bg-secondary">
                            {form.itemIds.length} selected
                          </span>
                        </label>

                        {selectedFoods.length > 0 && (
                          <div className="mb-2 d-flex flex-wrap gap-2">
                            {selectedFoods.map((f) => (
                              <span
                                key={f.id}
                                className="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle d-inline-flex align-items-center"
                              >
                                {f.name}
                                <button
                                  type="button"
                                  className="btn-close btn-close-sm ms-2"
                                  style={{ fontSize: "0.6rem" }}
                                  onClick={() => removeItem(f.id)}
                                  aria-label="Remove"
                                ></button>
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="input-group mb-2">
                          <span className="input-group-text bg-body">
                            <i className="bi bi-search"></i>
                          </span>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Search food items..."
                            value={foodFilter}
                            onChange={(e) => setFoodFilter(e.target.value)}
                          />
                        </div>

                        <div
                          className={`border rounded-3 ${errors.itemIds ? "border-danger" : ""}`}
                          style={{ maxHeight: "240px", overflowY: "auto" }}
                        >
                          {filteredFoods.length === 0 ? (
                            <div className="p-3 text-center text-muted small">
                              No food items found.
                            </div>
                          ) : (
                            <ul className="list-group list-group-flush">
                              {filteredFoods.map((f) => {
                                const checked = form.itemIds.includes(f.id);
                                return (
                                  <li
                                    key={f.id}
                                    className="list-group-item d-flex align-items-center justify-content-between"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleItem(f.id)}
                                  >
                                    <div className="d-flex align-items-center gap-2">
                                      <input
                                        type="checkbox"
                                        className="form-check-input m-0"
                                        checked={checked}
                                        onChange={() => toggleItem(f.id)}
                                        onClick={(e) => e.stopPropagation()}
                                      />
                                      <div>
                                        <div className="fw-semibold">
                                          {f.name}
                                        </div>
                                        <small className="text-muted">
                                          {f.category}
                                        </small>
                                      </div>
                                    </div>
                                    <span className="text-muted small">
                                      ₹{f.price}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                        {errors.itemIds && (
                          <div className="text-danger small mt-1">
                            {errors.itemIds}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="modal-footer border-0 pt-0">
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={closeModal}
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                          ></span>
                          Saving...
                        </>
                      ) : editingId ? (
                        "Save Changes"
                      ) : (
                        "Save Menu"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div
            className="modal-backdrop fade show"
            onClick={closeModal}
            style={{ zIndex: 1050 }}
          ></div>
        </>
      )}
    </div>
  );
}
