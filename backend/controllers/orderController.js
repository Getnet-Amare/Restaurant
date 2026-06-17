const Order = require("../models/Order");
const { getNextOrderId } = require("../utils/Counter");

// READ
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("table", "tableNo");

    res.json(orders);
  } catch (error) {
    console.error("GET ORDERS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// // CREATE
// const createOrder = async (req, res) => {
//   try {
//     console.log("REQ BODY:", req.body);

//     const { customerId, orderType, table, items, totalPrice } = req.body;

//     const orderId = await getNextOrderId();

//     const order = new Order({
//       orderId,
//       customerId,
//       orderType,
//       table: orderType === "dine-in" ? table : null,
//       items,
//       totalPrice,
//     });
//     const savedOrder = await Order.findById(order._id).populate(
//       "table",
//       "tableNo",
//     );
//     await order.save();

//     res.status(201).json(order);
//   } catch (err) {
//     console.error("CREATE ORDER ERROR:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

const createOrder = async (req, res) => {
  try {
    const { customerId, orderType, table, items, totalPrice } = req.body;

    const orderId = await getNextOrderId();

    const order = new Order({
      orderId,
      customerId,
      orderType,
      table: orderType === "dine-in" ? table : null,
      items,
      totalPrice,
      paymentStatus: "unpaid",
      status: "Pending",
    });

    await order.save();

    const savedOrder = await Order.findById(order._id).populate(
      "table",
      "tableNo",
    );

    res.status(201).json(savedOrder);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    ).populate("table", "tableNo");

    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    // 🔐 ROLE CHECK (PUT IT HERE)
    if (req.user.role !== "admin" && req.user.role !== "waiter") {
      return res.status(403).json({ message: "Not allowed" });
    }

    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ EXPORT (COMMONJS ONLY)
module.exports = {
  getOrders,
  createOrder,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
};
