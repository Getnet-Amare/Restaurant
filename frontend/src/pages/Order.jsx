import { useEffect, useState } from "react";
import { getTables } from "../services/tableService";
import { createOrder, getOrders } from "../services/orderService";
import { useLocation, useNavigate } from "react-router-dom";
import "./styles/order.css";

function Order() {
  const navigate = useNavigate();
  const location = useLocation();

  const [items, setItems] = useState(location.state?.items || []);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);
  const [orderType, setOrderType] = useState("");
  const [tableId, setTableId] = useState("");

  const loadOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadTables = async () => {
    try {
      const res = await getTables();
      setTables(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadOrders();
    loadTables();
  }, []);

  const handleSaveOrder = async () => {
    try {
      if (!orderType) {
        alert("Please select order type");
        return;
      }

      if (orderType === "dine-in" && !tableId) {
        alert("Please select table");
        return;
      }

      const orderData = {
        orderType,
        table: orderType === "dine-in" ? tableId : null,
        items,
        totalPrice: total,
      };

      const res = await createOrder(orderData);

      alert(`Order Created Successfully: ${res.data.orderId}`);

      navigate("/payment", {
        state: {
          orderCode: res.data.orderId,
          orderMongoId: res.data._id,
          total: res.data.totalPrice,
        },
      });
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to create order");
    }
  };
  const increaseQty = (index) => {
    const updated = [...items];
    updated[index].quantity += 1;
    setItems(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...items];

    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
    }

    setItems(updated);
  };

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  return (
    <div className="order-container">
      <h2>Order Page</h2>

      <div className="form-group">
        <label>Order Type</label>

        <select
          value={orderType}
          onChange={(e) => setOrderType(e.target.value)}
        >
          <option value="">Select Type</option>
          <option value="dine-in">Dine In</option>
          <option value="takeaway">Takeaway</option>
          <option value="delivery">Delivery</option>
        </select>
      </div>

      {orderType === "dine-in" && (
        <div className="form-group">
          <label>Table</label>

          <select value={tableId} onChange={(e) => setTableId(e.target.value)}>
            <option value="">Select Table</option>

            {tables.map((table) => (
              <option key={table._id} value={table._id}>
                {table.tableNo}
              </option>
            ))}
          </select>
        </div>
      )}

      <h3>Current Order</h3>

      <table>
        <thead>
          <tr>
            <th>Menu</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="4">No Items Selected</td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={index}>
                <td>{item.menuName}</td>
                <td>
                  <button type="button" onClick={() => decreaseQty(index)}>
                    -
                  </button>

                  <span style={{ margin: "0 10px" }}>{item.quantity}</span>

                  <button type="button" onClick={() => increaseQty(index)}>
                    +
                  </button>
                </td>
                <td>{item.price}</td>
                <td>{item.price * item.quantity}</td>
                <td>
                  <button type="button" onClick={() => removeItem(index)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h3>Total Price: {total}</h3>

      <button onClick={handleSaveOrder}>Save Order</button>
    </div>
  );
}

export default Order;
