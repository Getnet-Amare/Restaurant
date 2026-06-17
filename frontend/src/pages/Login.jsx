import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import "./styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);

      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else if (res.data.user.role === "waiter") {
        navigate("/waiter");
      } else {
        navigate("/");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input name="email" placeholder="Email" onChange={handleChange} />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">Login</button>

          <button type="button" onClick={() => navigate("/reset")}>
            Forgot Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
