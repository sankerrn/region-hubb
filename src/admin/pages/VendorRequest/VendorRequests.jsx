import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import styles from "./VendorRequests.module.css";

const VendorRequests = () => {
  const [vendors, setVendors] = useState([]);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const response = await axios.get("http://localhost:5000/vendor-requests");
        setVendors(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchVendors();
  }, []);

  const handleAccept = async (id) => {
    try {
      const response = await axios.put(`http://localhost:5000/vendor-accept/${id}`);
      setMessage(response.data.message);
      setVendors(vendors.map((vendor) => (vendor._id === id ? { ...vendor, vendor_status: "accepted" } : vendor)));
    } catch (err) {
      console.error(err.message);
      setMessage("Server error");
    }
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage("");
  };

  return (
    <Container maxWidth="lg" className={styles.container}>
      <Typography variant="h4" align="center" className={styles.heading}>
        Vendor Requests
      </Typography>
      {message && (
        <Typography variant="body1" align="center" className={styles.message}>
          {message}
        </Typography>
      )}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Pincode</TableCell>
              <TableCell>Latitude</TableCell>
              <TableCell>Longitude</TableCell>
              <TableCell>Photo</TableCell>
              <TableCell>Proof</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor._id}>
                <TableCell>{vendor.vendor_name}</TableCell>
                <TableCell>{vendor.vendor_email}</TableCell>
                <TableCell>{vendor.vendor_address}</TableCell>
                <TableCell>{vendor.vendor_pincode}</TableCell>
                <TableCell>{vendor.vendor_lat}</TableCell>
                <TableCell>{vendor.vendor_lon}</TableCell>
                <TableCell>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={() => handleImageClick(`http://localhost:5000/uploads/${vendor.vendor_photo}`)}
                  >
                    View Photo
                  </Button>
                </TableCell>
                <TableCell>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={() => handleImageClick(`http://localhost:5000/uploads/${vendor.vendor_proof}`)}
                  >
                    View Proof
                  </Button>
                </TableCell>
                <TableCell>{vendor.vendor_status}</TableCell>
                <TableCell>
                  {vendor.vendor_status === "requested" && (
                    <Button variant="contained" color="primary" onClick={() => handleAccept(vendor._id)}>
                      Accept
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Image Modal */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>View Image</DialogTitle>
        <DialogContent>
          <img src={selectedImage} alt="Selected" style={{ width: "100%", height: "auto" }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default VendorRequests;