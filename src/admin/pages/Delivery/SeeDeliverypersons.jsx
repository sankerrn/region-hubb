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
} from "@mui/material";
import styles from "./SeeDeliveryPersons.module.css";

const SeeDeliveryPersons = () => {
  const [deliveryPersons, setDeliveryPersons] = useState([]);
  const [filteredDeliveryPersons, setFilteredDeliveryPersons] = useState([]);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortCriteria, setSortCriteria] = useState("name_asc");

  useEffect(() => {
    const fetchDeliveryPersons = async () => {
      try {
        const response = await axios.get("http://localhost:5000/accepted-delivery-persons");
        setDeliveryPersons(response.data);
        setFilteredDeliveryPersons(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchDeliveryPersons();
  }, []);

  const handleSearchChange = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = deliveryPersons.filter((person) =>
      person.name.toLowerCase().includes(query)
    );
    setFilteredDeliveryPersons(filtered);
  };

  const handleSortChange = (event) => {
    const criteria = event.target.value;
    setSortCriteria(criteria);

    let sortedDeliveryPersons = [...filteredDeliveryPersons];
    switch (criteria) {
      case "name_asc":
        sortedDeliveryPersons.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name_desc":
        sortedDeliveryPersons.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }
    setFilteredDeliveryPersons(sortedDeliveryPersons);
  };

  const handleRemove = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:5000/delivery-person-remove/${id}`);
      setMessage(response.data.message);
      setDeliveryPersons(deliveryPersons.filter((person) => person._id !== id));
      setFilteredDeliveryPersons(filteredDeliveryPersons.filter((person) => person._id !== id));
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
        Accepted Delivery Persons
      </Typography>
      {message && (
        <Typography variant="body1" align="center" className={styles.message}>
          {message}
        </Typography>
      )}

      {/* Search Box and Sort Dropdown */}
      <Box className={styles.searchSortContainer}>
        <TextField
          label="Search Delivery Persons"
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
          </Select>
        </FormControl>
      </Box>

      {/* Delivery Person Cards */}
      <Grid container spacing={3}>
        {filteredDeliveryPersons.map((person) => (
          <Grid item key={person._id} xs={12} sm={6} md={4}>
            <Card elevation={3} className={styles.card}>
              <CardContent>
                <Typography variant="h6" className={styles.cardTitle}>
                  {person.name}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Email:</strong> {person.email}
                </Typography>
                <Typography variant="body2" className={styles.cardText}>
                  <strong>Status:</strong> {person.status}
                </Typography>
                <Box className={styles.links}>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={() => handleImageClick(`http://localhost:5000/uploads/${person.photo}`)}
                    className={styles.link}
                  >
                    View Photo
                  </Button>
                  <Button
                    variant="text"
                    color="primary"
                    onClick={() => handleImageClick(`http://localhost:5000/uploads/${person.a_proof}`)}
                    className={styles.link}
                  >
                    View Proof
                  </Button>
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => handleRemove(person._id)}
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
      <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
        <DialogTitle>View Image</DialogTitle>
        <DialogContent>
          <img
            src={selectedImage}
            alt="Selected"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "80vh", // Ensure the image fits within the screen height
              objectFit: "contain", // Maintain aspect ratio
            }}
          />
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

export default SeeDeliveryPersons;