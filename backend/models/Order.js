const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  orderId: String,

  orderType: {
    type: String,
    required: true,
    enum: ["dine-in", "takeaway", "delivery"],
  },

  table: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TableAssign",
    default: null,
  },

  items: [
    {
      menuId: String,
      menuName: String,
      price: Number,
      quantity: Number,
    },
  ],

  totalPrice: Number,
  paymentStatus: {
    type: String,
    defualt: "unpaid",
    enum: ["paid", "unpaid", "fail"],
  },
  status: {
    type: String,

    enum: ["Pending", "Preparing", "Ready", "Completed"],
  },
});
module.exports = mongoose.model("Order", orderSchema);
