import React, { useState, useEffect } from "react";
import { TextField, Button, Container, Typography, Box, Grid, Paper, MenuItem } from "@mui/material";
import axios from "axios";
import styles from "./ProductForm.module.css";

const ProductForm = ({ vendorId }) => {
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    details: "",
    offer: "",
    price: "",
    category_id: "",
    vendor_id: vendorId
  });

  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://localhost:5000/categories");
        setCategories(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/products", productData);
      setMessage(response.data.message);
      setProductData({
        name: "",
        description: "",
        details: "",
        offer: "",
        price: "",
        category_id: "",
        vendor_id: vendorId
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
            Add New Product
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Product Name" name="name" value={productData.name} onChange={handleChange} margin="normal" required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Description" name="description" value={productData.description} onChange={handleChange} margin="normal" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Details" name="details" value={productData.details} onChange={handleChange} margin="normal" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Offer" name="offer" value={productData.offer} onChange={handleChange} margin="normal" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Price" name="price" type="number" value={productData.price} onChange={handleChange} margin="normal" required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Category"
                  name="category_id"
                  value={productData.category_id}
                  onChange={handleChange}
                  margin="normal"
                  required
                >
                  {categories.map((category) => (
                    <MenuItem key={category._id} value={category._id}>
                      {category.category_name}
                    </MenuItem>
                  ))}
                </TextField>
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

export default ProductForm;