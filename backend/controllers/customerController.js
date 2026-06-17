const Customer = require("../models/Customer");
// READ
const getCustomers = async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
};

// CREATE
const createCustomer = async (req, res) => {
  const newCustomer = await Customer.create(req.body);
  res.json(newCustomer);
};

// UPDATE
const updateCustomer = async (req, res) => {
  const updatedCustomer = await Customer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );

  res.json(updatedCustomer);
};

// DELETE
const deleteCustomer = async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
