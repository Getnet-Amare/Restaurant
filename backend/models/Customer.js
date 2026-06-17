const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  customerId: {
    type: String,
    unique: true,
    required: true,
  },

  fullName: String,

  email: {
    type: String,
    unique: true,
  },

  address: String,

  appointmentTime: Date,

  created: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Customer", customerSchema);
