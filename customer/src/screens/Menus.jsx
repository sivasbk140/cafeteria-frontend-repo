import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import CartPanel from "../components/CartPanel";
import FoodItemCard from "../components/FoodItemCard";
import { getMenuForDay } from "../services/customerFoodApi";
import { useCart } from "../context/CartContext";
import { getFoodItemId } from "../utils/foodItemIdentity";

const DAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const MEAL_SECTIONS = [
  { key: "BREAKFAST", label: "Breakfast", icon: "bi-sunrise" },
  { key: "LUNCH", label: "Lunch", icon: "bi-sun" },
  { key: "DINNER", label: "Dinner", icon: "bi-moon-stars" },
];

const todayDay = () => {
  const idx = new Date().getDay();
  return idx === 0 ? "SUNDAY" : DAYS[idx - 1];
};

const titleCase = (s) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";

// ✅ FIXED normalization (safe + consistent IDs)
const normalizeMenuItem = (it) => ({
  id: getFoodItemId(it),
  name: it.foodItemName ?? it.name,
  price: Number(it.foodItemPrice ?? it.price) || 0,
  description: it.foodItemDescription ?? it.description ?? "",
  quantity: Number(it.foodItemQuantity ?? it.quantity) || 0,
  category: it.foodItemCategory ?? it.category ?? "",
  image: it.image,
  available: it.available !== false,
});

function Menus() {
  const [selectedDay, setSelectedDay] = useState(todayDay());
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { cart, stockReductions, stockVersion } = useCart();

  const fetchMenus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMenuForDay(selectedDay);
      const data = Array.isArray(res.data)
        ? res.data
        : res.data
          ? [res.data]
          : [];

      setMenus(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load menu for the selected day.");
      setMenus([]);
    } finally {
      setLoading(false);
    }
  }, [selectedDay, stockVersion]);

  useEffect(() => {
    const load = async () => {
      await fetchMenus();
    };

    load();
  }, [fetchMenus]);

  // ✅ FIXED: stock sync with cart (NO mutation)
  const sectionedItems = useMemo(() => {
    const grouped = { BREAKFAST: [], LUNCH: [], DINNER: [] };

    menus.forEach((menu) => {
      const cat = (menu.category || "").toUpperCase();
      if (!grouped[cat]) return;

      (menu.items || []).forEach((it) => {
        const normalized = normalizeMenuItem(it);

        const cartEntry = cart.find((c) => c.id === normalized.id);
        const cartQty = cartEntry ? cartEntry.quantity : 0;
        const orderedQty = Number(stockReductions[normalized.id]) || 0;

        grouped[cat].push({
          ...normalized,
          quantity: Math.max(normalized.quantity - orderedQty - cartQty, 0),
        });
      });
    });

    return grouped;
  }, [menus, cart, stockReductions]);

  const totalItems =
    sectionedItems.BREAKFAST.length +
    sectionedItems.LUNCH.length +
    sectionedItems.DINNER.length;

  return (
    <div className="d-flex flex-grow-1 overflow-hidden">
      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <Header title="Menus" />

        {/* Day Selector */}
        <div className="px-4 pt-3 pb-2 bg-white border-bottom">
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <span className="text-muted me-2">
              <i className="bi bi-calendar-week me-1"></i>Select day:
            </span>

            {DAYS.map((d) => (
              <button
                key={d}
                className={`btn btn-sm rounded-pill ${
                  selectedDay === d ? "btn-success" : "btn-outline-secondary"
                }`}
                onClick={() => setSelectedDay(d)}
              >
                {titleCase(d)}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow-1 overflow-auto p-4 bg-light">
          {loading ? (
            <div className="text-center text-muted py-5">
              <div className="spinner-border text-success mb-2" />
              <div>Loading {titleCase(selectedDay)}'s menu...</div>
            </div>
          ) : error ? (
            <div className="alert alert-danger d-flex justify-content-between align-items-center">
              <span>{error}</span>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={fetchMenus}
              >
                Retry
              </button>
            </div>
          ) : totalItems === 0 ? (
            <div className="text-center text-muted py-5">
              <i className="bi bi-journal-x display-4"></i>
              <p className="mt-3 mb-0">
                No menu planned for {titleCase(selectedDay)}.
              </p>
            </div>
          ) : (
            MEAL_SECTIONS.map((section) => {
              const items = sectionedItems[section.key];

              return (
                <div key={section.key} className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                    <i className={`${section.icon} fs-4 me-2 text-success`}></i>

                    <h5 className="m-0 fw-bold">
                      {titleCase(selectedDay)} — {section.label}
                    </h5>

                    <span className="badge bg-secondary ms-2">
                      {items.length}
                    </span>
                  </div>

                  {items.length === 0 ? (
                    <div className="bg-white rounded-3 p-3 text-muted small fst-italic shadow-sm">
                      No {section.label.toLowerCase()} items planned.
                    </div>
                  ) : (
                    items.map((item) => (
                      <FoodItemCard
                        key={`${section.key}-${item.id}`}
                        item={item}
                      />
                    ))
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <CartPanel />
    </div>
  );
}

export default Menus;
