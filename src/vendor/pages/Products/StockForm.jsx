import React, { useState, useEffect } from "react";
import { TextField, Button, Container, Typography, Box, Grid, Paper, MenuItem } from "@mui/material";
import axios from "axios";
import styles from "./StockForm.module.css";

const StockForm = () => {
  const [stockData, setStockData] = useState({
    stock_quantity: "",
    stock_date: "",
    product_id: ""
  });

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const vendorId = sessionStorage.getItem("vendorId");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/products?vendorId=${vendorId}`);
        setProducts(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchProducts();
  }, [vendorId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStockData({ ...stockData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/stocks", stockData);
      setMessage(response.data.message);
      setStockData({
        stock_quantity: "",
        stock_date: "",
        product_id: ""
      });
    } catch (err) {
      console.error(err.message);
      setMessage("Server error");
    }
  };

  return (
    <Container maxWidth="md" className={styles.container}>
      <Paper elevation={3} className={styles.paper}>
        <Box className={styles.box}>
          <Typography variant="h4" align="center" className={styles.heading}>
            Add Stock
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Product"
                  name="product_id"
                  value={stockData.product_id}
                  onChange={handleChange}
                  margin="normal"
                  required
                >
                  {products.map((product) => (
                    <MenuItem key={product._id} value={product._id}>
                      {product.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stock Quantity"
                  name="stock_quantity"
                  type="number"
                  value={stockData.stock_quantity}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stock Date"
                  name="stock_date"
                  type="date"
                  value={stockData.stock_date}
                  onChange={handleChange}
                  margin="normal"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  required
                />
              </Grid>
            </Grid>
            <Box className={styles.buttonContainer}>
              <Button type="submit" variant="contained" color="primary" size="large">
                Submit
              </Button>
            </Box>
          </form>
          {message && (
            <Typography variant="body1" align="center" className={styles.message}>
              {message}
            </Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default StockForm;