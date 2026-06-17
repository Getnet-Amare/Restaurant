const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

require("dotenv").config();

const customerRoutes = require("./routes/customerRoutes");
const menuRoutes = require("./routes/menuRoutes");
const orderItemRoutes = require("./routes/orderItemRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const staffRoutes = require("./routes/staffRoutes");
const TableAssignRoutes = require("./routes/tableRoutes");

const authRoutes = require("./routes/authRoutes");
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orderItems", orderItemRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/table", TableAssignRoutes);
app.listen(5000, () => {
  console.log("Server Running");
});
