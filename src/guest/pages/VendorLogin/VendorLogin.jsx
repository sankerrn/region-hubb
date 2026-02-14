import React, { useState } from 'react';
import { Box, Button, Card, Stack, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './VendorLogin.module.css';

const VendorLogin = () => {
  const [vendorname, setVendorname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      vendorname: vendorname,
      password: password
    };

    try {
      const res = await axios.post("http://localhost:5000/vendor-login", data);
      const { id, login } = res.data;

      if (login === "Vendor") {
        sessionStorage.setItem("vendorId", id);
        navigate("/vendor/products");
      } else {
        setError("Invalid vendor name or password");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  const handleRegister = () => {
    navigate("/vendor-register");
  };

  return (
    <Box className={styles.container}>
      <Box className={styles.loginBox}>
        <Card className={styles.card}>
          <Stack spacing={2} direction="column" component="form" onSubmit={handleSubmit}>
            <Typography variant="h4" align="center">Vendor Login</Typography>
            <TextField
              label="Vendor Name"
              variant="outlined"
              value={vendorname}
              onChange={(e) => setVendorname(e.target.value)}
              required
            />
            <TextField
              label="Password"
              variant="outlined"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <Typography color="error">{error}</Typography>}
            <Button type="submit" variant="contained">Login</Button>
          </Stack>
          <Button
            variant="outlined"
            color="primary"
            onClick={handleRegister}
            className={styles.registerButton}
          >
            Register New Vendor
          </Button>
        </Card>
      </Box>
    </Box>
  );
};

export default VendorLogin;