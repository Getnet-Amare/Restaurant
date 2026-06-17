const TableAssign = require("../models/TableAssign");
// READ
const getTableAssigns = async (req, res) => {
  const TableAssigns = await TableAssign.find();
  res.json(TableAssigns);
};

// CREATE
const createTableAssign = async (req, res) => {
  const newTableAssign = await TableAssign.create(req.body);
  res.json(newTableAssign);

  try {
    const exists = await Table.findOne({
      tableNo: req.body.tableNo,
    });

    if (exists) {
      return res.status(400).json({
        message: "Table number already exists",
      });
    }

    const table = await Table.create(req.body);

    res.status(201).json(table);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// UPDATE
const updateTableAssign = async (req, res) => {
  const updatedTableAssign = await TableAssign.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );

  res.json(updatedTableAssign);
};

// DELETE
const deleteTableAssign = async (req, res) => {
  await TableAssign.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  getTableAssigns,
  createTableAssign,
  updateTableAssign,
  deleteTableAssign,
};
