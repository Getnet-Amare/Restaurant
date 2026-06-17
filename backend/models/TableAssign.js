const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema({
  tableNo: { type: Number, unique: true, required: true },

  capacity: Number, // number of chairs

  status: {
    type: String,
    enum: ["available", "occupied", "reserved"],
    default: "available",
  },
});

module.exports = mongoose.model("TableAssign", tableSchema);
