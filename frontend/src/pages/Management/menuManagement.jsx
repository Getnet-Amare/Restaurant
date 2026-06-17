import { useEffect, useState } from "react";
import {
  getMenus,
  createMenu,
  updateMenu,
  deleteMenu,
} from "../../services/menuService";
import "../styles/menumangt.css";

function MenuManagement() {
  const [menus, setMenus] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "Breakfast",
    status: "available",
  });

  // ================= LOAD MENUS =================
  const loadMenus = async () => {
    try {
      const res = await getMenus();

      console.log("MENUS:", res.data);

      setMenus(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredMenus = menus.filter((item) => {
    const text = `${item.name || ""} ${item.category || ""}`.toLowerCase();

    return text.includes(search.toLowerCase());
  });

  useEffect(() => {
    loadMenus();
  }, []);

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT (ADD / UPDATE) =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!form.name || !form.price || !form.category) {
        alert("Name, price and category are required");
        return;
      }

      const payload = {
        name: form.name.trim(),
        price: Number(form.price),
        category: form.category,
        status: form.status || "available",
      };

      if (editId) {
        await updateMenu(editId, payload);
      } else {
        await createMenu(payload);
      }

      setForm({
        name: "",
        price: "",
        category: "Breakfast",
        status: "available",
      });

      setEditId(null);
      loadMenus();
    } catch (err) {
      console.log(err.response?.data || err);
      alert("Failed to save menu");
    }
  };

  // ================= EDIT =================
  const handleEdit = (item) => {
    console.log("EDIT CLICKED", item);

    setForm({
      name: item.name,
      price: item.price,
      category: item.category,
      status: item.status,
    });
    {
      setEditId(item._id);
    }

    setEditId(item._id);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (window.confirm("Delete this menu?")) {
      try {
        await deleteMenu(id);
        loadMenus();
      } catch (err) {
        alert("Failed to delete menu");
      }
    }
  };

  // ================= TOGGLE STATUS =================
  const toggleStatus = async (item) => {
    try {
      const updatedStatus =
        item.status === "available" ? "unavailable" : "available";

      await updateMenu(item._id, {
        ...item,
        status: updatedStatus,
      });

      loadMenus();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  // ================= UI =================
  return (
    <div className="menu-container">
      <h2>Menu Management</h2>

      {/* FORM */}
      <form className="inputmanage" onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter New Menu"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Drink</option>
        </select>

        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Menus..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>
            ×
          </button>
        )}
      </div>
      {/* TABLE */}
      <table border="1">
        <thead>
          <tr>
            <th>Menu</th>
            <th>Price</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredMenus.map((item) => (
            <tr
              key={item._id}
              className={item.status === "unavailable" ? "disabled-row" : ""}
            >
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>{item.category}</td>

              <td>{item.status}</td>

              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>

                <button onClick={() => handleDelete(item._id)}>Delete</button>

                <button onClick={() => toggleStatus(item)}>
                  {item.status === "available" ? "Disable" : "Enable"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MenuManagement;
