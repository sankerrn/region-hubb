import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import styles from "./SeeVendors.module.css";

const SeeVendors = () => {
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [message, setMessage] = useState("");
  const [openImage, setOpenImage] = useState(false);
  const [openProducts, setOpenProducts] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [vendorProducts, setVendorProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortCriteria, setSortCriteria] = useState("name_asc");

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const response = await axios.get("http://localhost:5000/accepted-vendors");
        setVendors(response.data);
        setFilteredVendors(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchVendors();
  }, []);

  const fetchVendorProducts = async (vendorId) => {
    setLoading(true);
    try {
      // Fetch products
      const productsRes = await axios.get(`http://localhost:5000/vendor-products/${vendorId}`);
      const products = productsRes.data;
      
      // For each product, fetch additional data
      const productsWithDetails = await Promise.all(
        products.map(async (product) => {
          // Fetch average rating
          const ratingRes = await axios.get(`http://localhost:5000/product-average-rating/${product._id}`);
          const avgRating = ratingRes.data.averageRating || 0;
          
          // Fetch total complaints
          const complaintsRes = await axios.get(`http://localhost:5000/product-complaints-count/${product._id}`);
          const complaintsCount = complaintsRes.data.count || 0;
          
          // Fetch total buys (orders)
          const ordersRes = await axios.get(`http://localhost:5000/product-orders-count/${product._id}`);
          const ordersCount = ordersRes.data.count || 0;
          
          return {
            ...product,
            avgRating,
            complaintsCount,
            ordersCount
          };
        })
      );
      
      setVendorProducts(productsWithDetails);
    } catch (err) {
      console.error(err.message);
      setMessage("Failed to fetch product details");
    } finally {
      setLoading(false);
    }
  };

  const handleVendorClick = (vendor) => {
    setSelectedVendor(vendor);
    fetchVendorProducts(vendor._id);
    setOpenProducts(true);
  };

  const handleSearchChange = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = vendors.filter((vendor) =>
      vendor.vendor_name.toLowerCase().includes(query)
    );
    setFilteredVendors(filtered);
  };

  const handleSortChange = (event) => {
    const criteria = event.target.value;
    setSortCriteria(criteria);

    let sortedVendors = [...filteredVendors];
    switch (criteria) {
      case "name_asc":
        sortedVendors.sort((a, b) => a.vendor_name.localeCompare(b.vendor_name));
        break;
      case "name_desc":
        sortedVendors.sort((a, b) => b.vendor_name.localeCompare(a.vendor_name));
        break;
      case "location_asc":
        sortedVendors.sort((a, b) => a.vendor_pincode.localeCompare(b.vendor_pincode));
        break;
      case "location_desc":
        sortedVendors.sort((a, b) => b.vendor_pincode.localeCompare(a.vendor_pincode));
        break;
      default:
        break;
    }
    setFilteredVendors(sortedVendors);
  };

  const handleRemove = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:5000/vendor-remove/${id}`);
      setMessage(response.data.message);
      setVendors(vendors.filter((vendor) => vendor._id !== id));
      setFilteredVendors(filteredVendors.filter((vendor) => vendor._id !== id));
    } catch (err) {
      console.error(err.message);
      setMessage("Server error");
    }
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setOpenImage(true);
  };

  const handleCloseImage = () => {
    setOpenImage(false);
    setSelectedImage("");
  };

  const handleCloseProducts = () => {
    setOpenProducts(false);
    setSelectedVendor(null);
    setVendorProducts([]);
  };

  return (
    <Container maxWidth="lg" className={styles.container}>
      <Typography variant="h4" align="center" className={styles.heading}>
        Accepted Vendors
      </Typography>
      {message && (
        <Typography variant="body1" align="center" className={styles.message}>
          {message}
        </Typography>
      )}

      {/* Search Box and Sort Dropdown */}
      <Box className={styles.searchSortContainer}>
        <TextField
          label="Search Vendors"
          variant="outlined"
          value={searchQuery}
          onChange={handleSearchChange}
          className={styles.searchBox}
        />
        <FormControl variant="outlined" className={styles.sortDropdown}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortCriteria}
            onChange={handleSortChange}
            label="Sort By"
          >
            <MenuItem value="name_asc">Name (A-Z)</MenuItem>
            <MenuItem value="name_desc">Name (Z-A)</MenuItem>
            <MenuItem value="location_asc">Location (A-Z)</MenuItem>
            <MenuItem value="location_desc">Location (Z-A)</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Vendor Cards */}
      <Grid container spacing={3}>
        {filteredVendors.map((vendor) => (
          <Grid item key={vendor._id} xs={12} sm={6} md={4}>
            <Card 
              elevation={3} 
              className={styles.card}
              onClick={() => handleVendorClick(vendor)}
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <Typography variant="h6" className={styles.cardTitle}>
                  {vendor.vendor_name}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Email:</strong> {vendor.vendor_email}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Address:</strong> {vendor.vendor_address}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Pincode:</strong> {vendor.vendor_pincode}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Latitude:</strong> {vendor.vendor_lat}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Longitude:</strong> {vendor.vendor_lon}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Status:</strong> {vendor.vendor_status}
                </Typography>
                <Box className={styles.links}>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageClick(`http://localhost:5000/uploads/${vendor.vendor_photo}`);
                    }}
                    className={styles.link}
                  >
                    View Photo
                  </Button>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageClick(`http://localhost:5000/uploads/${vendor.vendor_proof}`);
                    }}
                    className={styles.link}
                  >
                    View Proof
                  </Button>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageClick(`http://localhost:5000/uploads/${vendor.vendor_proof}`);
                    }}
                    className={styles.link}
                  >
                    View Products
                  </Button>
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(vendor._id);
                  }}
                  className={styles.removeButton}
                >
                  Remove
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Image Modal */}
      <Dialog open={openImage} onClose={handleCloseImage} maxWidth="lg" fullWidth>
        <DialogTitle>View Image</DialogTitle>
        <DialogContent>
          <img
            src={selectedImage}
            alt="Selected"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "80vh",
              objectFit: "contain",
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseImage} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Products Modal */}
      <Dialog 
        open={openProducts} 
        onClose={handleCloseProducts} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          {selectedVendor?.vendor_name}'s Products
        </DialogTitle>
        <DialogContent>
          {loading ? (
            <Box display="flex" justifyContent="center" p={4}>
              <CircularProgress />
            </Box>
          ) : vendorProducts.length === 0 ? (
            <Typography variant="body1" align="center" p={2}>
              No products found for this vendor.
            </Typography>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Product Name</TableCell>
                                        <TableCell align="right">ID</TableCell>

                    <TableCell align="right">Price</TableCell>
                    <TableCell align="right">Rating</TableCell>
                    <TableCell align="right">Complaints</TableCell>
                    <TableCell align="right">Total Buys</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vendorProducts.map((product) => (
                    <TableRow key={product._id}>
                      <TableCell component="th" scope="row">
                        {product.name}
                      </TableCell>
                      <TableCell align="right">{product._id.length > 6 ? product._id.substring(0, 10)  : product._id.substring(10)}</TableCell>

                      <TableCell align="right">${product.price.toFixed(2)}</TableCell>
                      <TableCell align="right">
                        {product.avgRating.toFixed(1)} ★
                      </TableCell>
                      <TableCell align="right">{product.complaintsCount}</TableCell>
                      <TableCell align="right">{product.ordersCount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseProducts} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SeeVendors;