import { useEffect, useMemo, useState } from "react";
import CartPanel from "../components/CartPanel";
import FoodItemCard from "../components/FoodItemCard";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import { getAvailableItems } from "../services/customerFoodApi";
import { getFoodItemId } from "../utils/foodItemIdentity";

const CATEGORIES = [
  { key: "ALL", label: "All" },
  { key: "VEG", label: "Veg" },
  { key: "NON_VEG", label: "Non Veg" },
  { key: "DESSERTS", label: "Desserts" },
  { key: "SOFT_DRINKS", label: "Soft Drinks" },
];

const normalizeFoodItem = (item) => {
  const id = getFoodItemId(item);

  return {
    id,
    name: item.foodItemName ?? item.name,
    price: Number(item.foodItemPrice ?? item.price) || 0,
    description: item.foodItemDescription ?? item.description ?? "",
    quantity: Number(item.foodItemQuantity ?? item.quantity) || 0,
    category: item.foodItemCategory ?? item.category ?? "",
    image: item.image,
    available: item.available !== false,
  };
};

const titleCase = (s) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";

const normalizeCategory = (category) =>
  String(category || "")
    .trim()
    .replace(/[\s-]+/g, "_")
    .toUpperCase();

const categoryAliases = {
  DESSERT: "DESSERTS",
  SOFTDRINK: "SOFT_DRINKS",
  SOFTDRINKS: "SOFT_DRINKS",
  DRINK: "SOFT_DRINKS",
  DRINKS: "SOFT_DRINKS",
};

const categoryKey = (category) => {
  const normalized = normalizeCategory(category);
  return categoryAliases[normalized] ?? normalized;
};

function FoodItems({ items }) {
  const { cart, stockReductions, stockVersion } = useCart();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [availableItems, setAvailableItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (items) return undefined;

    let active = true;

    const fetchItems = async () => {
      setLoading(true);
      try {
        const res = await getAvailableItems();
        if (!active) return;
        setAvailableItems(Array.isArray(res.data) ? res.data : []);
        setError("");
      } catch (err) {
        console.error(err);
        if (!active) return;
        setAvailableItems([]);
        setError("Unable to load available food items.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchItems();

    return () => {
      active = false;
    };
  }, [items, stockVersion]);

  const retryLoadItems = async () => {
    setLoading(true);
    try {
      const res = await getAvailableItems();
      setAvailableItems(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      console.error(err);
      setAvailableItems([]);
      setError("Unable to load available food items.");
    } finally {
      setLoading(false);
    }
  };

  const sourceItems = items ?? availableItems;
  const isLoading = items ? false : loading;

  const matchesCategory = (item, category) => {
    if (category === "ALL") return true;
    return categoryKey(item.category) === category;
  };

  const normalizedItems = useMemo(
    () => sourceItems.map(normalizeFoodItem).filter((item) => item.id),
    [sourceItems],
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();

    return normalizedItems
      .map((item) => {
        const cartQty =
          cart.find((cartItem) => cartItem.id === item.id)?.quantity ?? 0;
        const orderedQty = Number(stockReductions[item.id]) || 0;

        return {
          ...item,
          quantity: Math.max(item.quantity - orderedQty - cartQty, 0),
        };
      })
      .filter((item) => {
        if (!matchesCategory(item, activeCategory)) return false;
        if (!q) return true;

        return (
          item.name?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q)
        );
      });
  }, [normalizedItems, search, activeCategory, cart, stockReductions]);

  const activeCategoryLabel =
    CATEGORIES.find((category) => category.key === activeCategory)?.label ??
    titleCase(activeCategory);

  return (
    <div className="d-flex flex-grow-1 overflow-hidden">
      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <Header title="Food Items" />

        <div className="px-4 pt-3 pb-2 bg-white border-bottom">
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <span className="text-muted me-2">
              <i className="bi bi-tags me-1"></i>Select category:
            </span>

            {CATEGORIES.map((category) => (
              <button
                key={category.key}
                className={`btn btn-sm rounded-pill ${
                  activeCategory === category.key
                    ? "btn-success"
                    : "btn-outline-secondary"
                }`}
                onClick={() => setActiveCategory(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-grow-1 overflow-auto p-4 bg-light">
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder={`Search ${
                activeCategory === "ALL"
                  ? "all food items"
                  : activeCategoryLabel
              }...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="text-center text-muted py-5">
              <div className="spinner-border text-success mb-2" />
              <div>Loading food items...</div>
            </div>
          ) : error ? (
            <div className="alert alert-danger d-flex justify-content-between align-items-center">
              <span>{error}</span>
              {!items && (
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={retryLoadItems}
                >
                  Retry
                </button>
              )}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center text-muted py-5">
              No items found
              {activeCategory === "ALL"
                ? ""
                : ` in ${activeCategoryLabel}`}
            </div>
          ) : (
            filteredItems.map((item) => (
              <FoodItemCard key={item.id} item={item} />
            ))
          )}
        </div>
      </div>

      <CartPanel />
    </div>
  );
}

export default FoodItems;
