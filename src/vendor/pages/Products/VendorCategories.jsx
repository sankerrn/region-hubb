import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Button, Grid2, Card, CardMedia, CardContent } from "@mui/material";
import styles from "./VendorCategories.module.css";

const VendorCategories = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const vendorId = sessionStorage.getItem("vendorId");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/vendor-categories?vendorId=${vendorId}`);
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, [vendorId]);

  const fetchProducts = async (categoryId) => {
    try {
      const res = await axios.get(`http://localhost:5000/products?categoryId=${categoryId}&vendorId=${vendorId}`);
      setProducts(res.data);
      setSelectedCategory(categoryId);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box className={styles.container}>
      <Typography variant="h4" align="center" gutterBottom>
        Vendor Categories
      </Typography>
      
      {/* Category Buttons */}
      <Box className={styles.categoryContainer}>
        {categories.map((category) => (
          <Button
            key={category._id}
            className={`${styles.categoryButton} ${selectedCategory === category._id ? styles.active : ""}`}
            onClick={() => fetchProducts(category._id)}
          >
            {category.category_name}
          </Button>
        ))}
      </Box>

      {/* Products Grid */}
      <Grid2 container spacing={3} className={styles.productGrid}>
        {products.map((product) => (
          <Grid2 item key={product._id} xs={12} sm={6} md={4} lg={3}>
            <Card className={styles.productCard}>
              {product.gallery && product.gallery.length > 0 && (
                <CardMedia
                  component="img"
                  height="200"
                  image={product.gallery[0].gallery_photo || "/placeholder.png"}
                  alt={product.name}
                />
              )}
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  Price: ${product.price}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Stock: {product.stock_quantity}
                </Typography>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>
    </Box>
  );
};

export default VendorCategories;