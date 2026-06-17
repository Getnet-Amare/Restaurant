import { useEffect, useState } from "react";
import {
  getTables,
  createTable,
  updateTable,
  deleteTable,
} from "../services/tableService";
import "./styles/table.css";

function Table() {
  const [tables, setTables] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    tableNo: "",
    capacity: "",
    status: "available",
  });
  const role = localStorage.getItem("role"); // ✅ ADD THIS LINE

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= LOAD TABLES =================
  // const loadTables = async () => {
  //   try {
  //     setLoading(true);
  //     const res = await getTables();
  //     setTables(res.data);
  //     setLoading(false);
  //   } catch (err) {
  //     setError("Failed to load tables");
  //     setLoading(false);
  //   }
  // };

  const loadTables = async () => {
    try {
      const res = await getTables();

      const tables = res.data || [];

      if (tables.length === 0) {
        console.log("No tables in database");
        return;
      }

      const available = tables.filter((t) => t.status === "available");

      if (available.length === 0) {
        console.log("No available tables");
      } else {
        alert("Table created successfully:");
      }
      setTables(tables);
    } catch (err) {
      console.log("Table fetch error:", err);
    }
  };
  useEffect(() => {
    loadTables();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SUBMIT (ADD / UPDATE) =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await updateTable(editId, form);
      } else {
        await createTable(form);
      }

      setForm({
        tableNo: "",
        capacity: "",
        status: "available",
      });

      setEditId(null);
      loadTables();
    } catch (err) {
      console.log(err);
      alert("Failed to save table");
    }
  };

  // ================= EDIT =================
  const handleEdit = (table) => {
    setForm({
      tableNo: table.tableNo,
      capacity: table.capacity,
      status: table.status,
    });

    setEditId(table._id);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (window.confirm("Delete this table?")) {
      try {
        await deleteTable(id);
        loadTables();
      } catch (err) {
        alert("Failed to delete table");
      }
    }
  };
  const user = JSON.parse(localStorage.getItem("user"));

  // ================= UI =================
  return (
    <div className="table-container">
      <h2>Table Management</h2>

      {/* ERROR */}
      {error && <p className="error">{error}</p>}

      {/* LOADING */}
      {loading && <p>Loading tables...</p>}

      {/* FORM */}
      <form className="table-form" onSubmit={handleSubmit}>
        <input
          name="tableNo"
          value={form.tableNo}
          onChange={handleChange}
          placeholder="Table Number"
        />

        <input
          name="capacity"
          value={form.capacity}
          onChange={handleChange}
          placeholder="Capacity"
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
        </select>

        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Table No</th>
            <th>Capacity</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tables.map((table) => (
            <tr key={table._id}>
              <td>{table.tableNo}</td>
              <td>{table.capacity}</td>
              <td>{table.status}</td>
              <td className="action-cell">
                <button className="edit-btn" onClick={() => handleEdit(table)}>
                  Edit
                </button>

                {role === "admin" && (
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(table._id)}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!loading && tables.length === 0 && <p>No tables found</p>}
    </div>
  );
}

export default Table;
