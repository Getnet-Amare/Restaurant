const OrderItem = require("../models/OrderItem");
// READ
const getOrderItems = async (req, res) => {
  try {
    const items = await OrderItem.find()
      .populate("order", "orderId")
      .populate("menu", "name price");

    res.status(200).json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// CREATE
const Menu = require("../models/Menu");

const createOrderItem = async (req, res) => {
  try {
    const { menu, order, quantity } = req.body;

    // 1. get menu from DB
    const menuItem = await Menu.findById(menu);

    if (!menuItem) {
      return res.status(404).json({ message: "Menu not found" });
    }

    // 2. calculate price
    const totalPrice = menuItem.price * quantity;

    // 3. create order item
    const newItem = await OrderItem.create({
      itemId: "I" + Date.now(),
      menu,
      order,
      quantity,
      price: totalPrice,
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updateOrderItem = async (req, res) => {
  const updatedOrderItem = await OrderItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );

  res.json(updatedOrderItem);
};

// DELETE
const deleteOrderItem = async (req, res) => {
  await OrderItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
const getOrderItemsByOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const items = await OrderItem.find({ order: orderId })
      .populate("order")
      .populate("menu");

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOrderItemsByOrder,
  getOrderItems,
  createOrderItem,
  updateOrderItem,
  deleteOrderItem,
};
