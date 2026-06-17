import { useEffect, useState } from "react";
import {
  getCustomers,
  createCustomer,
  deleteCustomer,
  updateCustomer,
} from "../services/customerService";
import "./styles/customer.css";
import { useNavigate } from "react-router-dom";
function Customers() {
  const [customers, setCustomers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [searchField, setSearchField] = useState("id");

  const navigate = useNavigate();
  const goToOrderItem = () => {
    navigate("/orderitem");
  };

  const filtered = customers.filter((c) =>
    String(c[searchField] || "")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const [form, setForm] = useState({
    customerId: "",
    fullName: "",
    email: "",
    address: "",
    appointmentTime: "",
  });
  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = (customer) => {
    setEditId(customer._id);

    setForm({
      customerId: customer.customerId,
      fullName: customer.fullName,
      email: customer.email,
      address: customer.address,
      appointmentTime: customer.appointmentTime
        ? customer.appointmentTime.slice(0, 16)
        : "",
    });
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    const res = await getCustomers();
    setCustomers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateCustomer(editId, form);
      setEditId(null);
    } else {
      await createCustomer(form);
    }

    setForm({
      customerId: "",
      fullName: "",
      email: "",
      address: "",
      appointmentTime: "",
    });

    loadCustomers();
  };

  const handleDelete = async (id) => {
    alert("Are you sure?");

    await deleteCustomer(id);
    loadCustomers();
  };

  return (
    <div className="customer-container">
      <h2>Customer Management</h2>

      <form className="customer-form" onSubmit={handleSubmit}>
        <input
          name="customerId"
          placeholder="Customer ID"
          value={form.customerId}
          onChange={handleChange}
        />

        <input
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          name="appointmentTime"
          type="datetime-local"
          value={form.appointmentTime}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update Customer" : "Add Customer"}
        </button>
      </form>

      {/* Search */}
      <div className="search-wrapper">
        <div className="search">
          <input
            className="search-box"
            placeholder={`Search by ${searchField}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <span className="clear-btn" onClick={() => setSearch("")}>
              ✖
            </span>
          )}
        </div>
        <select
          className="search-select"
          value={searchField}
          onChange={(e) => setSearchField(e.target.value)}
        >
          <option value="customerId">ID</option>
          <option value="fullName">Name</option>
          <option value="email">Email</option>
          <option value="address">Addres</option>
        </select>
      </div>

      <table className="customer-table">
        <thead>
          <tr>
            <th>Customer ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Appointment</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="4" className="no-data">
                No customer records found
              </td>
            </tr>
          ) : (
            filtered.map((c) => (
              <tr key={c._id}>
                <td>{c.customerId}</td>
                <td>{c.fullName}</td>
                <td>{c.email}</td>
                <td>{c.address}</td>

                <td>
                  {c.appointmentTime
                    ? new Date(c.appointmentTime).toLocaleString()
                    : "-"}
                </td>
                <td>{new Date(c.created).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => handleEdit(c)}>Edit</button>

                  <button onClick={() => handleDelete(c._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <br />
      <br />
      <button onClick={goToOrderItem}>Next</button>
    </div>
  );
}

export default Customers;
