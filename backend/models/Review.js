const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    required: true,
    unique: true, // 🔥 ensures ONE review per order
  },

  comment: {
    type: String,
    trim: true,
  },

  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },

  created: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Review", reviewSchema);
