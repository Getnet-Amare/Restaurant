const Menu = require("../models/Menu");
// READ
const getMenus = async (req, res) => {
  try {
    const menus = await Menu.find();

    console.log("DB MENUS:", menus);

    res.json(menus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
const createMenu = async (req, res) => {
  try {
    const { name, price, category, status } = req.body;

    const newMenu = await Menu.create({
      name,
      price,
      category,
      status,
    });

    res.status(201).json(newMenu);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const toggleMenuStatus = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);

    menu.status = menu.status === "available" ? "unavailable" : "available";

    await menu.save();

    res.json(menu);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
const updateMenu = async (req, res) => {
  const updatedMenu = await Menu.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(updatedMenu);
};

// DELETE
const deleteMenu = async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  getMenus,
  createMenu,
  updateMenu,
  deleteMenu,
  toggleMenuStatus,
};
