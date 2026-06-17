import { Routes, Route } from "react-router-dom";
import useDarkMode from "./Layouts/Darkmode";
import MainLayout from "./Layouts/MainLayouts";

import Home from "./Layouts/Home";
import Contact from "./Components/contact.jsx";
import About from "./Layouts/About.jsx";
import Menu from "./Pages/Menu.jsx";
import Customers from "./pages/Customers.jsx";
import Order from "./pages/Order.jsx";
import OrderItem from "./pages/OrderItems.jsx";
import Table from "./pages/Tables.jsx";
import Staff from "./pages/Staffs.jsx";
import Login from "./pages/Login.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import MenuManagement from "./pages/Management/menuManagement.jsx";
import Payment from "./pages/Payments.jsx";
import OrderManag from "./pages/Management/order.jsx";
import RegisterStaff from "./pages/Staffs.jsx";

import ProtectedRoute from "./Components/ProtectRouted";
// import Header2 from "./dashbord/header.jsx";
// import Footer2 from "./dashbord/footer.jsx";
import ThankYou from "./pages/ThankYou.jsx";
import TableAssign from "./pages/Tables.jsx";
function App() {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <Routes>
      {/* PUBLIC LAYOUT */}
      <Route
        path="/"
        element={<MainLayout darkMode={darkMode} setDarkMode={setDarkMode} />}
      >
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="menu" element={<Menu />} />
        <Route path="orders" element={<Order />} />
        <Route path="payment" element={<Payment />} />
        <Route path="table" element={<TableAssign />} />
        <Route path="/ordermanag/:id" element={<OrderManag />} />
        <Route path="table" element={<Table />} />
        <Route path="orderitem" element={<OrderItem />} />

        <Route path="thank-you" element={<ThankYou />} />
      </Route>
      <Route path="login" element={<Login />} />
      <Route path="/reset" element={<ResetPassword />} />

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <MainLayout darkMode={darkMode} setDarkMode={setDarkMode} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="customer" element={<Customers />} />
        <Route path="staff" element={<Staff />} />
        <Route path="menumanag" element={<MenuManagement />} />
        <Route path="ordermanag" element={<OrderManag />} />
        <Route path="registerstaff" element={<RegisterStaff />} />
      </Route>

      {/* WAITER */}
      <Route
        path="/waiter"
        element={
          <ProtectedRoute role="waiter" allowAdmin={true}>
            <MainLayout darkMode={darkMode} setDarkMode={setDarkMode} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="orders" element={<Order />} />
        <Route path="orderitem" element={<OrderItem />} />
        <Route path="table" element={<Table />} />
        <Route path="payment" element={<Payment />} />
      </Route>
    </Routes>
  );
}

export default App;
