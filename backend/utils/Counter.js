const Counter = require("../models/Counter");

// get next order id like ORD-0001
const getNextOrderId = async () => {
  const counter = await Counter.findOneAndUpdate(
    { name: "order" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  return "ORD-" + String(counter.seq).padStart(4, "0");
};

module.exports = {
  getNextOrderId,
};
