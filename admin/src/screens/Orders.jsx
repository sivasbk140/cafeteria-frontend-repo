import { useEffect, useState } from "react";
import OrderDetailsModal from "../components/orders/OrderDetailsModal.jsx";
import OrderFilters from "../components/orders/OrderFilters.jsx";
import OrdersTable from "../components/orders/OrdersTable.jsx";
import {
  cancelOrder,
  getAllOrders,
  getOrderById,
  getOrdersByStatus,
  updateOrderStatus,
} from "../services/orderApi.js";
import { getErrorMessage } from "../utils/orderHelpers.js";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [searchStatus, setSearchStatus] = useState("ALL_ORDERS");

  const fetchOrders = () => {
    getAllOrders()
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSearch = () => {
    if (!searchId) return fetchOrders();

    getOrderById(searchId)
      .then((res) => setOrders([res.data]))
      .catch(() => alert("Order not found"));
  };

  const handleView = (orderId) => {
    setShowModal(true);
    setLoadingDetail(true);
    setSelectedOrder(null);

    getOrderById(orderId)
      .then((res) => setSelectedOrder(res.data))
      .catch((err) => {
        console.error(err);
        alert("Failed to load order details");
        setShowModal(false);
      })
      .finally(() => setLoadingDetail(false));
  };

  const handleStatusFilter = async (status) => {
    setSearchStatus(status);

    try {
      if (status === "ALL_ORDERS") {
        const res = await getAllOrders();
        setOrders(res.data);
      } else {
        const res = await getOrdersByStatus(status);
        setOrders(res.data);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load orders");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const handleStatusChange = (orderId, newStatus) => {
    if (!newStatus) return;

    updateOrderStatus(orderId, newStatus)
      .then((res) => {
        const updated = res.data;
        setOrders((prev) =>
          prev.map((order) =>
            order.orderId === orderId
              ? { ...order, status: updated.status }
              : order,
          ),
        );
      })
      .catch((err) => {
        console.error(err);
        alert(getErrorMessage(err, "Failed to update order status"));
      });
  };

  const handleCancel = (orderId) => {
    if (!window.confirm(`Cancel order #${orderId}?`)) return;

    cancelOrder(orderId)
      .then((res) => {
        const updated = res.data;
        setOrders((prev) =>
          prev.map((order) =>
            order.orderId === orderId
              ? { ...order, status: updated.status }
              : order,
          ),
        );
      })
      .catch((err) => {
        console.error(err);
        alert(getErrorMessage(err, "Failed to cancel order"));
      });
  };

  return (
    <div className="p-3">
      <h4 className="fw-bold mb-3">Order List</h4>

      <OrderFilters
        searchId={searchId}
        searchStatus={searchStatus}
        onSearch={handleSearch}
        onSearchIdChange={setSearchId}
        onStatusChange={handleStatusFilter}
      />

      <OrdersTable
        orders={orders}
        onCancel={handleCancel}
        onStatusChange={handleStatusChange}
        onView={handleView}
      />

      {showModal && (
        <OrderDetailsModal
          loading={loadingDetail}
          order={selectedOrder}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default Orders;
