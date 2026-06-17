import { useState, useEffect } from "react";
import {
  createPayment,
  getPayments,
  deletePayment,
} from "../services/paymentService";
import { useLocation, useNavigate } from "react-router-dom";
import "./styles/payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  // Data from Order page
  const orderCode = location.state?.orderCode || "";
  const orderMongoId = location.state?.orderMongoId || "";
  const total = location.state?.total || 0;
  const [payments, setPayments] = useState([]);

  const [form, setForm] = useState({
    paymentId: `PAY-${Date.now()}`,
    order: "",
    amount: 0,
    currency: "ETB",
    method: "cash",
    status: "success",
    transactionId: "",
  });

  const role = localStorage.getItem("role");

  const loadPayments = async () => {
    const res = await getPayments();
    setPayments(res.data);
  };
  const filteredPay = payments.filter((p) => {
    const text =
      `${p.paymentId || ""} ${p.order?.orderId || p.order || ""}`.toLowerCase();
    return text.includes((search || "").toLowerCase());
  });
  useEffect(() => {
    loadPayments();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete payment?")) {
      await deletePayment(id);
      loadPayments();
    }
  };
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      order: orderCode,
      amount: total,
    }));
  }, [orderCode, total]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const isDigitalPayment = [
    "telebirr",
    "cbe_birr",
    "bank_transfer",
    "card",
  ].includes(form.method);

  const handlePayment = async (e) => {
    e.preventDefault();

    try {
      if (!orderMongoId) {
        alert("Order ID missing");
        return;
      }

      const payload = {
        paymentId: form.paymentId,
        orderId: orderMongoId,
        amount: Number(form.amount),
        method: form.method,
        status: "success",
        transactionId: form.transactionId,
      };

      console.log("PAYLOAD:", payload);

      await createPayment(payload);

      alert("Payment Successful");

      // ✅ FIXED REDIRECT
      navigate(`/ordermanag/${orderMongoId}`);
    } catch (err) {
      console.error("PAYMENT ERROR:", err);
      alert(err.response?.data?.message || "Payment Failed");
    }
  };

  return (
    <div className="payment-table-section">
      <div className="payment-container">
        <h2>Payments</h2>

        <form onSubmit={handlePayment}>
          <div>
            <label>Payment ID</label>
            <input
              type="text"
              name="paymentId"
              value={form.paymentId}
              readOnly
            />
          </div>

          <div>
            <label>Order ID</label>
            <input type="text" name="order" value={form.order} readOnly />
          </div>

          <div>
            <label>Amount</label>
            <input type="number" name="amount" value={form.amount} readOnly />
          </div>

          <div>
            <label>Currency</label>
            <input type="text" name="currency" value={form.currency} readOnly />
          </div>

          <div>
            <label>Payment Method</label>

            <select name="method" value={form.method} onChange={handleChange}>
              <option value="cash">Cash</option>
              <option value="telebirr">Telebirr</option>
              <option value="cbe_birr">CBE Birr</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="card">Card</option>
            </select>
          </div>

          {isDigitalPayment && (
            <div>
              <label>Transaction ID</label>

              <input
                type="text"
                name="transactionId"
                placeholder="Enter Transaction ID"
                value={form.transactionId}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div>
            <label>Status</label>
            <input type="text" value="success" readOnly />
          </div>

          <button type="submit">Confirm Payment</button>
        </form>

        <div></div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Tables..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>
            ×
          </button>
        )}
      </div>
      <h2>Payments</h2>
      {(role === "admin" || role === "waiter") && (
        <table className="payment-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Payment ID</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPay.map((p) => (
              <tr key={p._id}>
                <td>
                  <span className="order-id">
                    {p.order?.orderId || p.order?._id || "N/A"}
                  </span>
                </td>
                <td>{p.paymentId}</td>
                <td>{p.amount}</td>
                <td>{p.method}</td>
                <td>{p.status}</td>

                <td>
                  {/* DELETE ONLY ADMIN */}
                  {role === "admin" && (
                    <button onClick={() => handleDelete(p._id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default Payment;
