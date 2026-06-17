const mongoose = require("mongoose");
const Counter = require("./Counter");

const staffSchema = new mongoose.Schema({
  staffId: { type: String, unique: true },

  fullName: String,
  username: {
    type: String,
    unique: true,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  phone: {
    type: String,
    unique: true,
    required: true,
  },
  isPasswordReset: { type: Boolean, default: false },
  password: String,
  phone: { type: String, unique: true },

  role: {
    type: String,
    enum: ["admin", "waiter"],
    default: "waiter",
  },
});

// ✅ FIXED AUTO ID
staffSchema.pre("save", async function () {
  if (!this.staffId) {
    const counter = await Counter.findOneAndUpdate(
      { name: "staff" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    const number = String(counter.seq).padStart(4, "0");
    this.staffId = "STF" + number;
  }
});

module.exports = mongoose.model("Staff", staffSchema);
