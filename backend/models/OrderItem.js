const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  itemId: {
    type: String,
    unique: true,
    required: true,
  },

  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
  },

  menu: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Menu",
  },

  quantity: Number,

  price: Number,
});

module.exports = mongoose.model("OrderItem", orderItemSchema);
