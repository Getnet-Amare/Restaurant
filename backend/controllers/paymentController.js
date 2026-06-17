const Payment = require("../models/Payment");
const Order = require("../models/Order");
// READ
const getPayments = async (req, res) => {
  const payments = await Payment.find().populate("order");
  res.json(payments);
};

const createPayment = async (req, res) => {
  const { orderId, amount, method, transactionId } = req.body;

  const order = await Order.findById(orderId);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.paymentStatus = "paid";
  await order.save();

  return res.status(200).json({
    message: "Payment successful",
    order,
  });
};
// GET ONE
const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate("order");
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// UPDATE
const updatePayment = async (req, res) => {
  const updatedPayment = await Payment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );

  res.json(updatedPayment);
};

// DELETE
const deletePayment = async (req, res) => {
  await Payment.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  getPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment,
};
