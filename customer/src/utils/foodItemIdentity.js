const slug = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getFoodItemId = (item = {}) => {
  const rawId =
    item.foodItemId ??
    item.foodId ??
    item.itemId ??
    item.menuItemId ??
    item.id;

  if (rawId !== undefined && rawId !== null && String(rawId).trim() !== "") {
    return String(rawId);
  }

  const name = item.foodItemName ?? item.name;
  return slug(name);
};
