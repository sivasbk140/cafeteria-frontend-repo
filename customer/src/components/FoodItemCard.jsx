import { useCart } from "../context/CartContext";
import { getFoodItemId } from "../utils/foodItemIdentity";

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

const categoryBadge = (category) => {
  const key = categoryAliases[normalizeCategory(category)] ?? normalizeCategory(category);

  switch (key) {
    case "VEG":
      return { label: "Veg", className: "food-badge food-badge-veg" };
    case "NON_VEG":
      return { label: "Non Veg", className: "food-badge food-badge-nonveg" };
    case "DESSERTS":
      return { label: "Desserts", className: "food-badge food-badge-desserts" };
    case "SOFT_DRINKS":
      return {
        label: "Soft Drinks",
        className: "food-badge food-badge-soft-drinks",
      };
    default:
      return category
        ? { label: category, className: "food-badge food-badge-default" }
        : null;
  }
};

function FoodItemCard({ item }) {
  const { addToCart } = useCart();

  const id = getFoodItemId(item);
  const price = Number(item.price) || 0;
  const availableStock = Number(item.quantity ?? 0);
  const isAvailable = availableStock > 0;
  const badge = categoryBadge(item.category);

  const data = {
    id,
    name: item.name,
    price,
    category: item.category,
    description: item.description,
    availableStock,
  };

  return (
    <div className="d-flex align-items-center bg-white rounded-3 p-3 mb-2 shadow-sm">
      <div className="flex-grow-1 me-3">
        <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
          <div className="fw-bold">{item.name}</div>
          {badge && <span className={badge.className}>{badge.label}</span>}
        </div>
        <div className="text-muted small">{item.description}</div>
        <div className="text-muted small">Stock: {availableStock}</div>
      </div>

      <div className="fw-bold me-3">₹{price.toFixed(2)}</div>

      <button
        className="btn btn-success btn-sm"
        onClick={() => addToCart(data)}
        disabled={!isAvailable}
      >
        {isAvailable ? "Add" : "Out Of Stock"}
      </button>
    </div>
  );
}

export default FoodItemCard;
