import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./userlogin.module.css";

const Login = () => {
  const [emailOrName, setEmailOrName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        emailOrName,
        password,
      });

      const { login, id } = res.data;

      if (login !== "error") {
        sessionStorage.setItem(`${login.toLowerCase()}Id`, id);

        const routes = {
          User: "/user/viewproducts",
          Admin: "/admin/dashboard",
          Vendor: "/vendor/products",
          Delivery: "/delivery/orders",
        };

        navigate(routes[login]);
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Login failed");
      console.error(err);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.card}>
        <h1 className={styles.logo}>RegionHub</h1>
        <p className={styles.tagline}>Login to manage your region smarter.</p>

        <input
          type="text"
          placeholder="Email or Username"
          className={styles.input}
          value={emailOrName}
          onChange={(e) => setEmailOrName(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className={styles.loginButton} onClick={handleLogin}>
          Sign In
        </button>

        <p className={styles.footerText}>© 2025 RegionHub. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Login;
