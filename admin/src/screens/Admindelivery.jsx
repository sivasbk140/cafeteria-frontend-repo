import { useEffect, useMemo, useState } from "react";
import AssignDeliveryModal from "../components/delivery/AssignDeliveryModal.jsx";
import DeliveryOrdersTable from "../components/delivery/DeliveryOrdersTable.jsx";
import DeliverySummary from "../components/delivery/DeliverySummary.jsx";
import {
  assignDeliveryStaff,
  getOrderById,
  getOrdersByStatus,
} from "../services/orderApi.js";
import { getAllUsers } from "../services/userApi.js";
import { asArray, getErrorMessage } from "../utils/orderHelpers.js";

const PREPARING_STATUS = "ORDER_PREPARING";
const ASSIGNED_STATUS = "ASSIGNED_DELIVERY_STAFF";

function Admindelivery() {
  const [orders, setOrders] = useState([]);
  const [deliveryStaff, setDeliveryStaff] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedStaffId, setSelectedStaffId] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const availableStaff = useMemo(
    () =>
      deliveryStaff.filter(
        (staff) => String(staff.role || "").toUpperCase() === "DELIVERY_STAFF",
      ),
    [deliveryStaff],
  );

  const selectedStaff = availableStaff.find(
    (staff) => String(staff.id) === String(selectedStaffId),
  );

  const fetchPageData = async () => {
    setLoading(true);
    setError("");

    try {
      const [ordersRes, usersRes] = await Promise.all([
        getOrdersByStatus(PREPARING_STATUS),
        getAllUsers(),
      ]);

      setOrders(asArray(ordersRes.data));
      setDeliveryStaff(asArray(usersRes.data));
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "Failed to load delivery assignment data"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    Promise.all([getOrdersByStatus(PREPARING_STATUS), getAllUsers()])
      .then(([ordersRes, usersRes]) => {
        if (cancelled) return;
        setOrders(asArray(ordersRes.data));
        setDeliveryStaff(asArray(usersRes.data));
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setError(
          getErrorMessage(err, "Failed to load delivery assignment data"),
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const openAssignModal = async (orderId) => {
    setSelectedOrder(null);
    setSelectedStaffId("");
    setSuccess("");
    setError("");
    setLoadingDetail(true);

    try {
      const res = await getOrderById(orderId);
      setSelectedOrder(res.data);
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "Failed to load order details"));
    } finally {
      setLoadingDetail(false);
    }
  };

  const closeModal = () => {
    if (assigning) return;
    setSelectedOrder(null);
    setSelectedStaffId("");
    setLoadingDetail(false);
  };

  const handleAssign = async () => {
    if (!selectedOrder || !selectedStaffId) return;

    setAssigning(true);
    setError("");
    setSuccess("");

    try {
      const orderId = selectedOrder.orderId;
      const res = await assignDeliveryStaff(orderId, selectedStaffId);
      const updatedStatus = res.data?.status || ASSIGNED_STATUS;

      setOrders((prev) => prev.filter((order) => order.orderId !== orderId));
      setSelectedOrder(null);
      setSelectedStaffId("");
      setSuccess(
        `Order #${orderId} assigned successfully. Status changed to ${updatedStatus}.`,
      );
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "Failed to assign delivery staff"));
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="p-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h4 className="fw-bold mb-1">Delivery Assignment</h4>
          <div className="text-muted small">
            Assign staff only for orders that are currently preparing.
          </div>
        </div>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={fetchPageData}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise me-1"></i>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
      {success && <div className="alert alert-success py-2">{success}</div>}

      <DeliverySummary
        ordersCount={orders.length}
        staffCount={availableStaff.length}
        nextStatus={ASSIGNED_STATUS}
      />

      <DeliveryOrdersTable
        orders={orders}
        loading={loading}
        hasStaff={availableStaff.length > 0}
        onAssignClick={openAssignModal}
      />

      {!loading && !availableStaff.length && (
        <div className="alert alert-warning py-2">
          No users with role DELIVERY_STAFF were found.
        </div>
      )}

      <AssignDeliveryModal
        assigning={assigning}
        loading={loadingDetail}
        order={selectedOrder}
        staff={availableStaff}
        selectedStaff={selectedStaff}
        selectedStaffId={selectedStaffId}
        onAssign={handleAssign}
        onClose={closeModal}
        onStaffChange={setSelectedStaffId}
      />
    </div>
  );
}

export default Admindelivery;
