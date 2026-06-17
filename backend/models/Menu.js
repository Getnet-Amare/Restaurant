const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  category: {
    type: String,
    enum: ["Breakfast", "Lunch", "Dinner", "Drink"],
    required: true,
  },

  status: {
    type: String,
    enum: ["available", "unavailable"],
    default: "available",
  },
});

module.exports = mongoose.model("Menu", menuSchema);
