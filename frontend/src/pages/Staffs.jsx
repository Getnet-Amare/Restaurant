import { useState, useEffect } from "react";
import api from "../services/axiosConfig";
import "./styles/staff.css";

function RegisterStaff() {
  const [staffs, setStaffs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    role: "waiter",
  });

  // ================= LOAD STAFFS =================
  const fetchStaffs = async () => {
    try {
      const res = await api.get("/staff");
      setStaffs(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Fetch error");
    }
  };
  const filteredStaffs = staffs.filter((s) =>
    `${s.fullName} ${s.username} ${s.email} ${s.phone} ${s.staffId}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  useEffect(() => {
    fetchStaffs();
  }, []);

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ================= EMAIL HANDLER =================
  const handleEmailChange = (e) => {
    setForm({
      ...form,
      email: e.target.value,
    });
  };

  // ================= SUBMIT (CREATE OR UPDATE) =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        // UPDATE
        await api.put(`/staff/${editingId}`, form);
        alert("Updated successfully");
      } else {
        // CREATE
        await api.post("/staff", form);
        alert("Staff created");
      }

      setForm({
        fullName: "",
        username: "",
        email: "",
        password: "",
        phone: "",
        role: "waiter",
      });

      setEditingId(null);
      fetchStaffs();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  // ================= EDIT =================
  const handleEdit = (staff) => {
    setEditingId(staff._id);

    setForm({
      fullName: staff.fullName,
      username: staff.username,
      email: staff.email,
      password: "", // keep empty for security
      phone: staff.phone,
      role: staff.role,
    });
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this staff?")) return;

    try {
      await api.delete(`/staff/${id}`);
      alert("Deleted");
      fetchStaffs();
    } catch (err) {
      alert(err.response?.data?.message || "Delete error");
    }
  };

  return (
    <div className="staff-container">
      {/* ================= FORM ================= */}
      <form onSubmit={handleSubmit} className="staff-form">
        <input
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleEmailChange}
        />

        <input
          type="password"
          name="password"
          placeholder={editingId ? "New Password (optional)" : "Password"}
          value={form.password}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <select name="role" value={form.role} onChange={handleChange}>
          <option value="waiter">Waiter</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : editingId ? "Update Staff" : "Register"}
        </button>
      </form>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search staff..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>
            ×
          </button>
        )}
      </div>
      {/* ================= TABLE ================= */}
      <table className="staff-table">
        <thead>
          <tr>
            <th>Staff ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStaffs.map((s) => (
            <tr key={s._id}>
              <td>
                <b>{s.staffId}</b>
              </td>
              <td>{s.fullName}</td>
              <td>{s.username}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.role}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RegisterStaff;
