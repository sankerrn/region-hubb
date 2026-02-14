import React, { useState, useEffect } from "react";
import { 
  TextField, 
  Button, 
  Container, 
  Typography, 
  Box, 
  Grid, 
  Paper, 
  MenuItem, 
  IconButton,
  Card,
  CardMedia,
  Snackbar,
  Alert,
  Stack,
  Divider
} from "@mui/material";
import { Delete as DeleteIcon, CloudUpload as UploadIcon } from "@mui/icons-material";
import axios from "axios";
import styles from "./GalleryForm.module.css";

const GalleryForm = () => {
  const [galleryData, setGalleryData] = useState({
    gallery_photo: null,
    product_id: "",
  });

  const [products, setProducts] = useState([]);
  const [images, setImages] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });
  const vendorId = sessionStorage.getItem("vendorId");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/products?vendorId=${vendorId}`);
        setProducts(response.data);
      } catch (err) {
        console.error(err.message);
        showSnackbar("Failed to fetch products", "error");
      }
    };

    fetchProducts();
  }, [vendorId]);

  const fetchImages = async (productId) => {
    try {
      const response = await axios.get(`http://localhost:5000/gallery/${productId}`);
      setImages(response.data);
    } catch (err) {
      console.error("Error fetching images:", err);
      showSnackbar("Failed to fetch images", "error");
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === "file") {
      setGalleryData({ ...galleryData, [name]: e.target.files[0] });
    } else {
      setGalleryData({ ...galleryData, [name]: value });
      if (name === "product_id") {
        fetchImages(value);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("gallery_photo", galleryData.gallery_photo);
      formData.append("product_id", galleryData.product_id);

      await axios.post("http://localhost:5000/gallery", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      showSnackbar("Image uploaded successfully!", "success");
      setGalleryData(prev => ({ ...prev, gallery_photo: null }));
      fetchImages(galleryData.product_id);
    } catch (err) {
      console.error(err.message);
      showSnackbar("Failed to upload image", "error");
    }
  };

  const handleDelete = async (imageId) => {
    try {
      await axios.delete(`http://localhost:5000/gallery/${imageId}`);
      setImages(images.filter((image) => image._id !== imageId));
      showSnackbar("Image deleted successfully!", "success");
    } catch (err) {
      console.error("Error deleting image:", err);
      showSnackbar("Failed to delete image", "error");
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container maxWidth="md" className={styles.container}>
      <Paper elevation={3} className={styles.paper}>
        <Typography variant="h4" align="center" className={styles.heading} gutterBottom>
          Product Gallery Management
        </Typography>
        
        <Divider sx={{ mb: 3 }} />

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Select Product"
                name="product_id"
                value={galleryData.product_id}
                onChange={handleChange}
                margin="normal"
                required
                variant="outlined"
              >
                {products.map((product) => (
                  <MenuItem key={product._id} value={product._id}>
                    {product.name} (₹{product.price})
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <Button
                component="label"
                variant="contained"
                startIcon={<UploadIcon />}
                fullWidth
                sx={{ py: 2 }}
              >
                Upload Product Image
                <input
                  type="file"
                  name="gallery_photo"
                  onChange={handleChange}
                  required
                  hidden
                />
              </Button>
              {galleryData.gallery_photo && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                  Selected: {galleryData.gallery_photo.name}
                </Typography>
              )}
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                disabled={!galleryData.gallery_photo || !galleryData.product_id}
                sx={{ py: 1.5 }}
              >
                Submit Image
              </Button>
            </Grid>
          </Grid>
        </form>

        {images.length > 0 && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="h5" className={styles.subHeading} gutterBottom>
              Product Gallery
            </Typography>
            <Grid container spacing={2}>
              {images.map((image) => (
                <Grid item xs={6} sm={4} md={3} key={image._id}>
                  <Card className={styles.imageCard}>
                    <CardMedia
                      component="img"
                      height="140"
                      image={image.gallery_photo}
                      alt="Product gallery"
                      className={styles.galleryImage}
                    />
                    <Box className={styles.imageOverlay}>
                      <IconButton
                        onClick={() => handleDelete(image._id)}
                        className={styles.deleteButton}
                        size="small"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default GalleryForm;