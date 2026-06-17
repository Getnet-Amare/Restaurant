import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  getOrders,
  createOrder,
  deleteOrder,
  updateOrder,
} from "../../services/orderService";
import { getTables } from "../../services/tableService";
import { createReview } from "../../services/reviewService";
import "../styles/ordermanag.css";

function OrderManag() {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const role = localStorage.getItem("role");

  const items = location.state?.items || [];
  const total = location.state?.total || 0;

  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);

  const [orderType, setOrderType] = useState("");
  const [tableId, setTableId] = useState("");

  const [editId, setEditId] = useState(null);

  // ⭐ REVIEW STATE
  const [reviewOrderId, setReviewOrderId] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const { id } = useParams();

  const filteredOrders = orders.filter((order) => {
    const text = `
    ${order.orderId || ""}
    ${order.customer?.name || ""}
    ${order.status || ""}
    ${order.table?.tableNumber || ""}
  `.toLowerCase();

    return text.includes(search.toLowerCase());
  });
  // ================= LOAD =================
  const loadOrders = async () => {
    const res = await getOrders();
    setOrders(res.data);

    // auto detect completed order for review
    const completed = res.data.find((o) => o.status === "Completed");
    if (completed) {
      setReviewOrderId(completed._id);
    }
  };

  const loadTables = async () => {
    const res = await getTables();
    setTables(res.data);
  };

  useEffect(() => {
    loadOrders();
    loadTables();
  }, []);

  // const filteredOrders = id ? orders.filter((o) => o._id === id) : orders;

  // ================= CREATE / UPDATE =================
  const handleSaveOrder = async () => {
    try {
      if (orderType === "dine-in") {
        const selectedTable = tables.find((t) => t._id === tableId);

        if (!selectedTable || selectedTable.status === "occupied") {
          alert("❌ This table is already occupied!");
          return;
        }
      }

      const payload = {
        orderType,
        table: orderType === "dine-in" ? tableId : null,
        status: "Pending",
      };

      if (editId) {
        await updateOrder(editId, payload);
        setEditId(null);
      } else {
        await createOrder(payload);
      }

      loadOrders();
      setOrderType("");
      setTableId("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Update failed");
    }
  };

  // ================= EDIT =================
  const handleEdit = (order) => {
    setEditId(order._id);
    setOrderType(order.orderType);
    setTableId(order.table?._id || "");
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    await deleteOrder(id);
    loadOrders();
  };

  // ================= STATUS UPDATE =================
  const handleStatusUpdate = async (id, status) => {
    try {
      await updateOrder(id, { status });

      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status } : o)),
      );

      // ⭐ SHOW REVIEW WHEN COMPLETED
      if (status === "Completed") {
        setReviewOrderId(id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ================= PAYMENT =================
  const handlePay = (order) => {
    navigate("/payment", {
      state: {
        orderCode: order.orderId,
        orderMongoId: order._id,
        total: order.totalPrice,
      },
    });
  };

  // ================= REVIEW SUBMIT =================
  const submitReview = async () => {
    try {
      await createReview({
        order: reviewOrderId,
        rating,
        comment,
      });

      alert("Review submitted successfully");

      navigate("/thank-you");
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  return (
    <div className="order-container">
      <h2>Order Management</h2>

      {/* TABLE LIST */}
      <hr />

      <h3>Order Lists</h3>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Order ID, Customer, Status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>
            ×
          </button>
        )}
      </div>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Type</th>
            <th>Table</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order._id}>
              <td>{order.orderId}</td>

              <td>{order.orderType}</td>

              <td>{order.table?.tableNo || "-"}</td>

              <td>
                <table className="nested-table">
                  <tbody>
                    {order.items?.map((item, i) => (
                      <tr key={i}>
                        <td>{item.menuName}</td>
                        <td>{item.quantity}</td>
                        <td>{item.price}</td>
                        <td>{item.quantity * item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </td>

              <td>{order.totalPrice}</td>

              <td>
                {role === "admin" || role === "waiter" ? (
                  <select
                    value={order.status || "Pending"}
                    onChange={(e) =>
                      handleStatusUpdate(order._id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Ready">Ready</option>
                    <option value="Completed">Completed</option>
                  </select>
                ) : (
                  <span>{order.status}</span>
                )}
              </td>

              {/* PAYMENT */}
              <td>
                {order.paymentStatus === "paid" ? (
                  <span style={{ color: "green" }}>Paid</span>
                ) : (
                  <span style={{ color: "orange" }}>Unpaid</span>
                )}
              </td>

              {/* ACTION */}
              <td>
                <button onClick={() => handleEdit(order)}>Edit</button>
                <button onClick={() => handleDelete(order._id)}>Delete</button>
                <button onClick={() => handlePay(order)}>Pay</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= REVIEW SECTION ================= */}
      {reviewOrderId && (
        <div className="review-box">
          <h3>Leave Review (Order Completed)</h3>

          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            placeholder="Rating"
          />

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Comment"
          />

          <button onClick={submitReview}>Submit Review</button>
        </div>
      )}
    </div>
  );
}

export default OrderManag;
