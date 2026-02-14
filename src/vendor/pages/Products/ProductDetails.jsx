import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  TextField,
  Container,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Rating,
  Snackbar,
  Alert,
  Stack,
  Chip
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import styles from "./ProductDetails.module.css";

const ProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [gallery, setGallery] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [updatedProduct, setUpdatedProduct] = useState({});
  const [reviewPopupOpen, setReviewPopupOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const [productRes, galleryRes, reviewsRes] = await Promise.all([
          axios.get(`http://localhost:5000/product-details/${productId}`),
          axios.get(`http://localhost:5000/product-gallery/${productId}`),
          axios.get(`http://localhost:5000/product-reviews/${productId}`)
        ]);
        
        setProduct(productRes.data);
        setUpdatedProduct(productRes.data);
        setGallery(galleryRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        console.error(err.message);
        setSnackbar({
          open: true,
          message: "Failed to fetch product details",
          severity: "error"
        });
      }
    };

    fetchProductDetails();
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedProduct({ ...updatedProduct, [name]: value });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/product-details/${productId}`, updatedProduct);
      setEditMode(false);
      setProduct(updatedProduct);
      setSnackbar({
        open: true,
        message: "Product updated successfully!",
        severity: "success"
      });
    } catch (err) {
      console.error(err.message);
      setSnackbar({
        open: true,
        message: "Failed to update product",
        severity: "error"
      });
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      try {
        await axios.delete(`http://localhost:5000/product-details/${productId}`);
        setSnackbar({
          open: true,
          message: "Product deleted successfully!",
          severity: "success"
        });
        setTimeout(() => navigate("/products"), 1500);
      } catch (err) {
        console.error(err.message);
        setSnackbar({
          open: true,
          message: "Failed to delete product",
          severity: "error"
        });
      }
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container maxWidth="lg" className={styles.container}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
        color="inherit"
      >
        Back to Products
      </Button>

      <Paper elevation={3} className={styles.paper}>
        <Box className={styles.box}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h4" className={styles.heading}>
              {product.name}
            </Typography>
            {!editMode && (
              <Stack direction="row" spacing={2}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<EditIcon />}
                  onClick={() => setEditMode(true)}
                >
                  Edit
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              </Stack>
            )}
          </Box>

          <Grid container spacing={4}>
            {/* Product Images */}
            <Grid item xs={12} md={5}>
              <Card className={styles.productCard}>
                {gallery.length > 0 ? (
                  <>
                    <CardMedia
                      component="img"
                      height="350"
                      image={gallery[0].gallery_photo || "/placeholder.png"}
                      alt="Main Product Image"
                      className={styles.mainImage}
                    />
                    <Grid container spacing={1} mt={1}>
                      {gallery.slice(0, 4).map((image, index) => (
                        <Grid item xs={3} key={index}>
                          <CardMedia
                            component="img"
                            height="80"
                            image={image.gallery_photo || "/placeholder.png"}
                            alt={`Product ${index + 1}`}
                            className={styles.thumbnail}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </>
                ) : (
                  <Box height={350} display="flex" alignItems="center" justifyContent="center">
                    <Typography>No images available</Typography>
                  </Box>
                )}
              </Card>
            </Grid>

            {/* Product Details */}
            <Grid item xs={12} md={7}>
              <CardContent>
                {editMode ? (
                  <>
                    <TextField
                      fullWidth
                      label="Product Name"
                      name="name"
                      value={updatedProduct.name || ""}
                      onChange={handleChange}
                      margin="normal"
                      required
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Price (₹)"
                      name="price"
                      type="number"
                      value={updatedProduct.price || ""}
                      onChange={handleChange}
                      margin="normal"
                      required
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Description"
                      name="description"
                      value={updatedProduct.description || ""}
                      onChange={handleChange}
                      margin="normal"
                      multiline
                      rows={3}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Offer"
                      name="offer"
                      value={updatedProduct.offer || ""}
                      onChange={handleChange}
                      margin="normal"
                      multiline
                      rows={2}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Details"
                      name="details"
                      value={updatedProduct.details || ""}
                      onChange={handleChange}
                      margin="normal"
                      multiline
                      rows={4}
                      sx={{ mb: 3 }}
                    />
                    <Box display="flex" justifyContent="flex-end" gap={2}>
                      <Button
                        variant="outlined"
                        onClick={() => setEditMode(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<SaveIcon />}
                        onClick={handleUpdate}
                      >
                        Save Changes
                      </Button>
                    </Box>
                  </>
                ) : (
                  <>
                    <Box display="flex" alignItems="center" mb={3}>
                      <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mr: 2 }}>
                        ₹{product.price}
                      </Typography>
                      {product.offer && (
                        <Chip label={`Special Offer: ${product.offer}`} color="secondary" />
                      )}
                    </Box>
                    
                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Product Description
                    </Typography>
                    <Typography variant="body1" paragraph sx={{ mb: 3 }}>
                      {product.description || "No description available"}
                    </Typography>
                    
                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Product Details
                    </Typography>
                    <Typography variant="body1" paragraph sx={{ mb: 3 }}>
                      {product.details || "No details available"}
                    </Typography>
                    
                    <Button
                      variant="outlined"
                      onClick={() => setReviewPopupOpen(true)}
                      sx={{ mt: 2 }}
                    >
                      View Customer Reviews ({reviews.length})
                    </Button>
                  </>
                )}
              </CardContent>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Reviews Dialog */}
      <Dialog
        open={reviewPopupOpen}
        onClose={() => setReviewPopupOpen(false)}
        fullWidth
        maxWidth="md"
        scroll="paper"
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Customer Reviews</Typography>
          <IconButton onClick={() => setReviewPopupOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {reviews.length > 0 ? (
            <List>
              {reviews.map((review) => (
                <React.Fragment key={review._id}>
                  <ListItem alignItems="flex-start">
                    <ListItemText
                      primary={
                        <Box display="flex" justifyContent="space-between">
                          <Typography fontWeight="bold">
                            {review.user?.user_name || "Anonymous"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(review.createdAt)}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <>
                          <Rating
                            value={review.count}
                            readOnly
                            precision={0.5}
                            sx={{ my: 1 }}
                          />
                          <Typography variant="body2" color="text.primary">
                            {review.content}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                  <Divider variant="inset" component="li" />
                </React.Fragment>
              ))}
            </List>
          ) : (
            <Box py={4} textAlign="center">
              <Typography variant="body1" color="text.secondary">
                No reviews yet for this product.
              </Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>

      {/* Snackbar for notifications */}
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

export default ProductDetails;