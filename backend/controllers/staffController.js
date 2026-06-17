const Staff = require("../models/Staff");
const bcrypt = require("bcryptjs");

// GET ALL
const getStaffs = async (req, res) => {
  try {
    const staff = await Staff.find();
    res.json(staff);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
const createStaff = async (req, res) => {
  try {
    const { fullName, username, email, password, phone, role } = req.body;

    const emailExists = await Staff.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const usernameExists = await Staff.findOne({ username });
    if (usernameExists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const phoneExists = await Staff.findOne({ phone });
    if (phoneExists) {
      return res.status(400).json({ message: "Phone already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = new Staff({
      fullName,
      username,
      email,
      password: hashedPassword,
      phone,
      role,
    });

    await staff.save();

    res.status(201).json(staff);
  } catch (err) {
    console.log("🔥 STAFF CREATE ERROR:", err);
    res.status(500).json({
      message: err.message,
      error: err,
    });
  }
};

// UPDATE
const updateStaff = async (req, res) => {
  try {
    const data = { ...req.body };

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    const staff = await Staff.findByIdAndUpdate(req.params.id, data, {
      new: true,
    });

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    res.json(staff);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getStaffs,
  createStaff,
  updateStaff,
  deleteStaff,
};
