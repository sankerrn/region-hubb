import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Container,
  Paper,
  TextField,
  Chip,
  Stack,
  Divider,
  Skeleton
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import styles from "./Products.module.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [productImages, setProductImages] = useState({}); // Store images by product ID
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const vendorId = sessionStorage.getItem("vendorId");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:5000/products?vendorId=${vendorId}`
        );
        setProducts(response.data);
        
        // Fetch images for each product
        const imagesMap = {};
        await Promise.all(
          response.data.map(async (product) => {
            try {
              const galleryRes = await axios.get(
                `http://localhost:5000/product-gallery/${product._id}`
              );
              imagesMap[product._id] = galleryRes.data;
            } catch (err) {
              console.error(`Error fetching images for product ${product._id}:`, err.message);
              imagesMap[product._id] = [];
            }
          })
        );
        setProductImages(imagesMap);
      } catch (err) {
        console.error("Error fetching products:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [vendorId]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="xl" className={styles.container}>
      <Paper elevation={3} className={styles.paper}>
        <Box className={styles.header}>
          <Typography variant="h4" className={styles.heading}>
            Product Inventory
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => navigate("/vendor/add-product")}
            className={styles.addButton}
          >
            Add New Product
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />

        <TextField
          fullWidth
          label="Search products..."
          variant="outlined"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />
          }}
          sx={{ mb: 4 }}
          className={styles.searchBar}
        />

        {loading ? (
          <Grid container spacing={3}>
            {[...Array(8)].map((_, index) => (
              <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
                <Skeleton variant="rectangular" height={180} />
                <Box sx={{ pt: 0.5 }}>
                  <Skeleton />
                  <Skeleton width="60%" />
                </Box>
              </Grid>
            ))}
          </Grid>
        ) : filteredProducts.length > 0 ? (
          <Grid container spacing={3} className={styles.grid}>
            {filteredProducts.map((product) => {
              const images = productImages[product._id] || [];
              const mainImage = images[0]?.gallery_photo;
              
              return (
                <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
                  <Card className={styles.productCard} elevation={2}>
                    {mainImage ? (
                      <CardMedia
                        component="img"
                        height="200"
                        image={mainImage}
                        alt={product.name}
                        className={styles.productImage}
                      />
                    ) : (
                      <Box className={styles.imagePlaceholder}>
                        <Typography variant="body2">No Image Available</Typography>
                      </Box>
                    )}
                    <CardContent className={styles.cardContent}>
                      <Typography variant="h6" className={styles.productName}>
                        {product.name}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                        <Typography variant="body1" className={styles.productPrice}>
                          ₹{product.price}
                        </Typography>
                        {product.offer && (
                          <Chip label={`${product.offer}`} size="small" color="secondary" />
                        )}
                      </Stack>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        className={styles.productDescription}
                      >
                        {product.description?.length > 60
                          ? `${product.description.substring(0, 60)}...`
                          : product.description || "No description available"}
                      </Typography>
                      <Button
                        variant="outlined"
                        color="primary"
                        component={Link}
                        to={`/vendor/product-details/${product._id}`}
                        fullWidth
                        sx={{ mt: 2 }}
                      >
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <Box className={styles.noResults}>
            <Typography variant="h6" color="textSecondary">
              {searchQuery ? "No matching products found" : "No products available"}
            </Typography>
            {searchQuery && (
              <Button
                variant="text"
                color="primary"
                onClick={() => setSearchQuery("")}
                sx={{ mt: 1 }}
              >
                Clear search
              </Button>
            )}
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default Products;