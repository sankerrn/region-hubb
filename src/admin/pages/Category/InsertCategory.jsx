import React, { useState } from "react";
import { TextField, Button, Container, Typography, Box } from "@mui/material";
import axios from "axios";
import styles from "./InsertCategory.module.css";

const InsertCategory = () => {
  const [categoryName, setCategoryName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/category", {
        category_name: categoryName,
      });
      setMessage(response.data.message);
      setCategoryName("");
    } catch (err) {
      console.error(err.message);
      setMessage("Server error");
    }
  };

  return (
    <Container maxWidth="sm" className={styles.container}>
      <Box className={styles.box}>
        <Typography variant="h4" align="center" className={styles.heading}>
          Insert New Category
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Category Name"
            variant="outlined"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            margin="normal"
            required
            className={styles.inputField}
          />
          <Box className={styles.buttonContainer}>
  <Button
    type="button" // Use type="button" to prevent form submission
    variant="outlined"
    color="secondary"
    size="large"
    className={styles.cancelButton}
    onClick={() => setCategoryName("")} // Clear the input field on cancel
  >
    Cancel
  </Button>
  <Button
    type="submit"
    variant="contained"
    color="primary"
    size="large"
    className={styles.submitButton}
  >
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
    </Container>
  );
};

export default InsertCategory;