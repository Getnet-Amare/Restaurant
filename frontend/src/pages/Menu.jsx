import { useEffect, useState } from "react";
import { getMenus } from "../services/menuService";
import "./styles/menu.css";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [menus, setMenus] = useState([]);
  const [selected, setSelected] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadMenus();
  }, []);

  const loadMenus = async () => {
    const res = await getMenus();
    setMenus(res.data);
  };

  const handleCheck = (item) => {
    if (item.status !== "available") return;

    const exists = selected.find((m) => m._id === item._id);

    if (exists) {
      setSelected(selected.filter((m) => m._id !== item._id));
    } else {
      setSelected([...selected, item]);
    }
  };

  const total = selected.reduce((sum, item) => sum + item.price, 0);

  // ✅ send selected menus to OrderItem page
  const createOrder = () => {
    if (selected.length === 0) {
      alert("Please select items");
      return;
    }

    navigate("/orderitem", {
      state: {
        selectedMenus: selected,
      },
    });
  };

  const filterBy = (cat) =>
    menus.filter((m) => m.category?.toLowerCase() === cat);

  return (
    <>
      <h2 className="h2">Menu Page</h2>
      <div className="menu-page">
        <div className="menu-section">
          <CategoryTable
            title="Breakfast"
            items={filterBy("breakfast")}
            selected={selected}
            handleCheck={handleCheck}
          />

          <CategoryTable
            title="Lunch"
            items={filterBy("lunch")}
            selected={selected}
            handleCheck={handleCheck}
          />

          <CategoryTable
            title="Dinner"
            items={filterBy("dinner")}
            selected={selected}
            handleCheck={handleCheck}
          />

          <CategoryTable
            title="Drink"
            items={filterBy("drink")}
            selected={selected}
            handleCheck={handleCheck}
          />
        </div>

        <div className="summary">
          <h2>Selected Items</h2>

          {selected.map((item) => (
            <p key={item._id}>
              {item.name} - {item.price}
            </p>
          ))}

          <h3>Total: {total}</h3>

          <button onClick={createOrder}>Create Order</button>
        </div>
      </div>
    </>
  );
}

function CategoryTable({ title, items, selected, handleCheck }) {
  return (
    <div className="menu-card">
      <h2>{title}</h2>

      <table>
        <thead>
          <tr>
            <th>Food</th>
            <th>Price</th>
            <th>Select</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr
              key={item._id}
              className={item.status !== "available" ? "disabled-row" : ""}
            >
              <td>{item.name}</td>
              <td>{item.price}</td>

              <td>
                <input
                  type="checkbox"
                  disabled={item.status !== "available"}
                  checked={selected.some((s) => s._id === item._id)}
                  onChange={() => handleCheck(item)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Menu;
