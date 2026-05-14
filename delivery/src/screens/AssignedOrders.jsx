import { useEffect, useState } from "react";
import AssignedOrdersTable from "../components/AssignedOrdersTable.jsx";
import Header from "../components/Header.jsx";
import OrderDetailsModal from "../components/OrderDetailsModal.jsx";
import { useUser } from "../context/UserContext.jsx";
import {
  getAdminOrderById,
  getAssignedOrders,
  markOrderDelivered,
} from "../services/deliveryOrderApi.js";
import { asArray, getErrorMessage } from "../utils/helpers.js";

function AssignedOrders() {
  const { user } = useUser();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [delivering, setDelivering] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await getAssignedOrders(user.id);
      setOrders(asArray(res.data));
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "Failed to load assigned orders."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    getAssignedOrders(user.id)
      .then((res) => {
        if (!cancelled) setOrders(asArray(res.data));
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setError(getErrorMessage(err, "Failed to load assigned orders."));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user.id]);

  const handleView = async (orderId) => {
    setSelectedOrder(null);
    setLoadingDetail(true);
    setError("");
    setSuccess("");

    try {
      const res = await getAdminOrderById(orderId);
      setSelectedOrder(res.data);
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "Failed to load order details."));
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleDelivered = async () => {
    if (!selectedOrder) return;

    setDelivering(true);
    setError("");
    setSuccess("");

    try {
      const orderId = selectedOrder.orderId;
      await markOrderDelivered(orderId, user.id);
      setOrders((prev) => prev.filter((order) => order.orderId !== orderId));
      setSelectedOrder(null);
      setSuccess(`Order #${orderId} marked as delivered.`);
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "Failed to mark order as delivered."));
    } finally {
      setDelivering(false);
    }
  };

  const closeModal = () => {
    if (delivering) return;
    setSelectedOrder(null);
    setLoadingDetail(false);
  };

  return (
    <div className="d-flex flex-column flex-grow-1 overflow-hidden">
      <Header title="Assigned Orders" />
      <div className="flex-grow-1 overflow-auto p-4 bg-light">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h4 className="fw-bold mb-1">Orders To Deliver</h4>
            <div className="text-muted small">
              View your active assignments and update them after delivery.
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={fetchOrders}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise me-1"></i>
            Refresh
          </button>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}

        <AssignedOrdersTable
          loading={loading}
          orders={orders}
          onView={handleView}
        />
      </div>

      <OrderDetailsModal
        delivering={delivering}
        loading={loadingDetail}
        order={selectedOrder}
        onClose={closeModal}
        onMarkDelivered={handleDelivered}
      />
    </div>
  );
}

export default AssignedOrders;
