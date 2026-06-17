import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// ================= CUSTOMER =================
app.get("/customers", (req, res) => {
  db.query("SELECT * FROM Customer", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

app.post("/customers", (req, res) => {
  const q = "INSERT INTO Customer(name, phone, email, address) VALUES (?)";
  const values = [
    req.body.name,
    req.body.phone,
    req.body.email,
    req.body.address,
  ];

  db.query(q, [values], (err) => {
    if (err) return res.json(err);
    res.json("Customer created");
  });
});

// ================= MENU =================
app.get("/menu", (req, res) => {
  db.query("SELECT * FROM Menu", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

app.post("/menu", (req, res) => {
  const q =
    "INSERT INTO Menu(name, description, price, category, image) VALUES (?)";
  const values = [
    req.body.name,
    req.body.description,
    req.body.price,
    req.body.category,
    req.body.image,
  ];

  db.query(q, [values], (err) => {
    if (err) return res.json(err);
    res.json("Menu added");
  });
});

// ================= ORDERS =================
app.post("/orders", (req, res) => {
  const q =
    "INSERT INTO Orders(customer_id, total_price, status, payment_status) VALUES (?)";

  const values = [
    req.body.customer_id,
    req.body.total_price,
    "Pending",
    "Unpaid",
  ];

  db.query(q, [values], (err, data) => {
    if (err) return res.json(err);
    res.json({ orderId: data.insertId });
  });
});

app.get("/orders", (req, res) => {
  db.query("SELECT * FROM Orders", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

// ================= ORDER ITEMS =================
app.post("/order-items", (req, res) => {
  const q =
    "INSERT INTO OrderItems(order_id, menu_id, quantity, price) VALUES (?)";

  const values = [
    req.body.order_id,
    req.body.menu_id,
    req.body.quantity,
    req.body.price,
  ];

  db.query(q, [values], (err) => {
    if (err) return res.json(err);
    res.json("Order item added");
  });
});

// ================= PAYMENT =================
app.post("/payment", (req, res) => {
  const q =
    "INSERT INTO Payment(order_id, method, amount, status, transaction_id) VALUES (?)";

  const values = [
    req.body.order_id,
    req.body.method,
    req.body.amount,
    "Paid",
    req.body.transaction_id,
  ];

  db.query(q, [values], (err) => {
    if (err) return res.json(err);

    // update order status
    db.query("UPDATE Orders SET payment_status='Paid' WHERE id=?", [
      req.body.order_id,
    ]);

    res.json("Payment successful");
  });
});

// ================= STAFF =================
app.get("/staff", (req, res) => {
  db.query("SELECT * FROM Staff", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

app.post("/staff", (req, res) => {
  const q = "INSERT INTO Staff(name, role, phone, email) VALUES (?)";

  const values = [req.body.name, req.body.role, req.body.phone, req.body.email];

  db.query(q, [values], (err) => {
    if (err) return res.json(err);
    res.json("Staff added");
  });
});

// ================= START SERVER =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
