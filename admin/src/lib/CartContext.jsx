/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  addCartItem,
  cancelCustomerOrder,
  checkoutCart,
  getCustomerOrders,
  getCustomerOrderDetail,
  removeCartItem,
  viewCart,
} from "../services/customerOrderApi";
import { getFoodItemId } from "../utils/foodItemIdentity";
import { useUser } from "./UserContext";

const CartContext = createContext(null);

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const storageKey = (userId, name) => `breeze_${userId}_${name}`;

const normalizeCartItem = (item) => {
  const quantity = Number(item.quantity) || 0;
  const totalPrice = Number(item.totalPrice) || 0;
  const price = Number(item.price) || (quantity > 0 ? totalPrice / quantity : 0);

  return {
    ...item,
    id: getFoodItemId(item),
    name: item.foodItemName ?? item.name,
    price,
    quantity,
    totalPrice: totalPrice || price * quantity,
    maxQuantity:
      item.maxQuantity == null ? undefined : Number(item.maxQuantity) || 0,
  };
};

const normalizeStatus = (status) => {
  switch (status) {
    case "PLACED_ORDER":
      return "Placed";
    case "ORDER_CANCELLED":
      return "Order Cancelled";
    case "PREPARING":
      return "Preparing";
    case "OUT_FOR_DELIVERY":
      return "Out for Delivery";
    case "DELIVERED":
      return "Delivered";
    default:
      return status ?? "Placed";
  }
};

const normalizeOrder = (order) => ({
  ...order,
  orderId: order.orderId ?? order.id,
  status: normalizeStatus(order.status),
  items: Array.isArray(order.items) ? order.items.map(normalizeCartItem) : [],
  total: Number(order.total ?? order.totalPrice ?? order.totalAmount) || 0,
  deliveryLocation: order.deliveryAddress ?? order.deliveryLocation,
  deliverySlot: order.deliveryTime ?? order.deliverySlot,
  deliveryDay: order.deliveryDate ?? order.deliveryDay,
  placedAt: order.placedAt ?? order.createdAt ?? order.createdOn ?? new Date().toISOString(),
});

const canCancelOrder = (order) => order.status === "Placed";

const getErrorMessage = (err, fallback) =>
  err.response?.data?.message ||
  err.response?.data?.details?.[0] ||
  err.message ||
  fallback;

export function CartProvider({ children }) {
  const { user } = useUser();
  const userId = user.id;
  const keys = useMemo(
    () => ({
      cart: storageKey(userId, "cart"),
      orders: storageKey(userId, "orders"),
    }),
    [userId],
  );

  const [cart, setCart] = useState(() =>
    readStorage(keys.cart, [])
      .map(normalizeCartItem)
      .filter((item) => item.id && item.quantity > 0),
  );
  const [orders, setOrders] = useState(() =>
    readStorage(keys.orders, []).map(normalizeOrder),
  );
  const [cartLoading, setCartLoading] = useState(false);
  const [cartError, setCartError] = useState("");
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [stockVersion, setStockVersion] = useState(0);

  useEffect(() => {
    localStorage.setItem(keys.cart, JSON.stringify(cart));
  }, [cart, keys.cart]);

  useEffect(() => {
    localStorage.setItem(keys.orders, JSON.stringify(orders));
  }, [orders, keys.orders]);

  const syncCart = async () => {
    setCartLoading(true);
    setCartError("");

    try {
      const res = await viewCart(userId);
      const normalized = Array.isArray(res.data)
        ? res.data.map(normalizeCartItem).filter((item) => item.id)
        : [];
      setCart(normalized);
      return normalized;
    } catch (err) {
      console.error(err);
      setCartError(getErrorMessage(err, "Unable to sync cart from backend."));
      return cart;
    } finally {
      setCartLoading(false);
    }
  };

  const syncOrders = async () => {
    setOrdersLoading(true);
    setOrdersError("");

    try {
      const res = await getCustomerOrders(userId);
      const normalized = Array.isArray(res.data)
        ? res.data.map(normalizeOrder)
        : [];
      setOrders(normalized);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 404) {
        setOrders([]);
        return;
      }
      setOrdersError(getErrorMessage(err, "Unable to sync orders."));
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    // Cart and orders must be pulled from the backend when the logged-in shell mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    syncCart();
    syncOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const replaceCartFromResponse = (data) => {
    const normalized = Array.isArray(data)
      ? data.map(normalizeCartItem).filter((item) => item.id)
      : [];
    setCart(normalized);
    return normalized;
  };

  const addToCart = async (item) => {
    if (!item.name || Number(item.availableStock ?? item.quantity ?? 0) <= 0) {
      return;
    }

    try {
      const res = await addCartItem({
        userId,
        foodItemName: item.name,
        quantity: 1,
      });
      replaceCartFromResponse(res.data);
      setCartError("");
    } catch (err) {
      console.error(err);
      setCartError(getErrorMessage(err, "Unable to add item to cart."));
    }
  };

  const updateQuantity = async (id, delta) => {
    const item = cart.find((cartItem) => cartItem.id === String(id));
    if (!item) return;

    try {
      const res =
        delta > 0
          ? await addCartItem({
              userId,
              foodItemName: item.name,
              quantity: Math.abs(delta),
            })
          : await removeCartItem({
              userId,
              foodItemName: item.name,
              quantity: Math.abs(delta),
            });

      replaceCartFromResponse(res.data);
      setCartError("");
    } catch (err) {
      console.error(err);
      setCartError(
        getErrorMessage(err, "Unable to update cart quantity."),
      );
    }
  };

  const removeFromCart = async (id) => {
    const item = cart.find((cartItem) => cartItem.id === String(id));
    if (!item) return;

    try {
      const res = await removeCartItem({
        userId,
        foodItemName: item.name,
        quantity: item.quantity,
      });
      replaceCartFromResponse(res.data);
      setCartError("");
    } catch (err) {
      console.error(err);
      setCartError(getErrorMessage(err, "Unable to remove item."));
    }
  };

  const clearCart = () => setCart([]);

  const placeOrder = async (details) => {
    const deliveryRequest = {
      name: user.name,
      phone: details.phone,
      address: details.deliveryLocation,
      deliveryDate: details.deliveryDay,
      deliverySlot: details.deliverySlot,
    };

    const res = await checkoutCart(userId, deliveryRequest);
    const createdOrder = normalizeOrder(res.data);

    setOrders((prev) => [createdOrder, ...prev]);
    setCart([]);
    setStockVersion((version) => version + 1);
    await syncOrders();
    return createdOrder;
  };

  const getOrderDetail = async (orderId) => {
    const res = await getCustomerOrderDetail({ orderId, userId });
    return normalizeOrder(res.data);
  };

  const cancelOrder = async (orderId) => {
    const order = orders.find((o) => String(o.orderId) === String(orderId));

    if (!order || !canCancelOrder(order)) return false;

    try {
      const res = await cancelCustomerOrder(orderId, userId);
      const cancelledOrder = normalizeOrder(res.data);

      setOrders((prev) =>
        prev.map((o) =>
          String(o.orderId) === String(orderId) ? cancelledOrder : o,
        ),
      );
      await syncCart();
      setStockVersion((version) => version + 1);
      return true;
    } catch (err) {
      console.error(err);
      setOrdersError(getErrorMessage(err, "Unable to cancel order."));
      return false;
    }
  };

  const cartCount = cart.length;
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const stockReductions = {};

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        stockReductions,
        stockVersion,
        cartLoading,
        cartError,
        ordersLoading,
        ordersError,
        cartCount,
        cartTotal,
        canCancelOrder,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        placeOrder,
        getOrderDetail,
        cancelOrder,
        syncCart,
        syncOrders,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
