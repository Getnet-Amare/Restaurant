// import { useEffect, useState } from "react";
// import { useMemo } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./styles/orderItem.css";
// import { createOrder } from "../services/orderService";
// function OrderItem() {
//   // const [counter, setCounter] = useState(() => {
//   //   return Number(localStorage.getItem("orderCounter")) || 1;
//   // });
//   const location = useLocation();
//   const navigate = useNavigate();
//   // const [orderId, setOrderId] = useState("");
//   const selectedMenus = location.state?.selectedMenus || [];
//   const [savedOrder, setSavedOrder] = useState(null);
//   const [items, setItems] = useState([]);
//   const orderFromState = location.state;
//   // const generateOrderId = () => {
//   //   const id = String(counter).padStart(4, "0");
//   //   return `ORD-${id}`;
//   // };

//   // const goToOrder = async () => {
//   //   try {
//   //     const orderType = location.state?.orderType ?? "takeaway";

//   //     const table = location.state?.table ?? null;

//   //     const orderData = {
//   //       orderType,
//   //       table,
//   //       items,
//   //       totalPrice: total,
//   //     };

//   const goToOrder = () => {
//     navigate("/orders", {
//       state: {
//         items,
//         total,
//       },
//     });
//   };
//   // useEffect(() => {
//   //   const id = `ORD-${String(counter).padStart(4, "0")}`;
//   //   setOrderId(id);
//   // }, [counter]);
//   // 🧠 load selected menus into cart
//   useEffect(() => {
//     const mapped = selectedMenus.map((menu) => ({
//       menuId: menu._id,
//       menuName: menu.name,
//       price: menu.price,
//       quantity: 1,
//     }));

//     setItems(mapped);
//   }, [selectedMenus]);

//   // ➕ increase qty
//   const increaseQty = (index) => {
//     const updated = [...items];
//     updated[index].quantity += 1;
//     setItems(updated);
//   };

//   // ➖ decrease qty
//   const decreaseQty = (index) => {
//     const updated = [...items];
//     if (updated[index].quantity > 1) {
//       updated[index].quantity -= 1;
//     }
//     setItems(updated);
//   };

//   // 💰 total calculation
//   const total = items.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0,
//   );

//   return (
//     <div className="order-item-container">
//       <h2>🍽️ Order Items</h2>

//       <table>
//         <thead>
//           <tr>
//             <th>Menu</th>
//             <th>Qty</th>
//             <th>Price</th>
//             <th>Total</th>
//           </tr>
//         </thead>

//         <tbody>
//           {items.length === 0 ? (
//             <tr>
//               <td colSpan="4">No items found</td>
//             </tr>
//           ) : (
//             items.map((item, index) => (
//               <tr key={index}>
//                 <td>{item.menuName || item.name}</td>
//                 <td>{item.quantity}</td>
//                 <td>{item.price}</td>
//                 <td>{item.price * item.quantity}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>

//       {/* 🧾 ORDER SUMMARY (ONLY ONE ORDER ID + TOTAL) */}
//       <div style={{ marginTop: "20px" }}>
//         <h3>Order ID: {savedOrder?.orderId || "Not generated yet"}</h3>{" "}
//         <h2>Total: {total}</h2>
//         <button onClick={goToOrder}>Confirm Order</button>
//       </div>
//     </div>
//   );
// }

// export default OrderItem;
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./styles/orderItem.css";

function OrderItem() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedMenus = location.state?.selectedMenus || [];

  const [items, setItems] = useState([]);

  useEffect(() => {
    const mapped = selectedMenus.map((menu) => ({
      menuId: menu._id,
      menuName: menu.name,
      price: menu.price,
      quantity: 1,
    }));

    setItems(mapped);
  }, [selectedMenus]);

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

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const goToOrder = () => {
    navigate("/orders", {
      state: {
        items,
        total,
      },
    });
  };

  return (
    <div className="order-item-container">
      <h2>Order Items</h2>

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
              <td colSpan="5">No Items Selected</td>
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

      <div className="order-summary">
        <h3>Total Price: {total}</h3>

        <button onClick={goToOrder} disabled={items.length === 0}>
          Continue To Order
        </button>
      </div>
    </div>
  );
}

export default OrderItem;
