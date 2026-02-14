import React, { useState } from "react";
import axios from "axios";

const DeliveryLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/deliveryperson/login", {
        email,
        password,
      });

      // ✅ Save deliveryBoyId to sessionStorage
      sessionStorage.setItem("deliveryPersonId", res.data.deliveryBoyId);

      alert("Login successful!");
      window.location.href = "/delivery/orders"; // or use navigate("/delivery/orders");
    } catch (err) {
      console.error("Login error:", err);
      alert(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Delivery Person Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default DeliveryLogin;
