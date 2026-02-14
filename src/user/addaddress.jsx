import React, { useState } from "react";
import axios from "axios";
import styles from "./AddAddress.module.css"; // Correctly import the CSS module

const AddAddress = ({ userId }) => {
  const [content, setContent] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setContent(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/address", {
        user_id: userId,
        content,
      });
      if (response.data.message === "Address added successfully") {
        // Show success message
        setSuccessMessage("Address added successfully!");
        // Clear the form
        setContent("");
      } else {
        console.error("Error adding address:", response.data.message);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  return (
    <div className={styles.addressContainer}>
      <form className={styles.addressForm} onSubmit={handleSubmit}>
        <h2>Add New Address</h2>

        {successMessage && <p className={styles.successMessage}>{successMessage}</p>}

        <div className={styles.formGroup}>
          <textarea
            name="content"
            placeholder="Enter your address"
            value={content}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className={styles.submitButton}>
          Add Address
        </button>
      </form>
    </div>
  );
};

export default AddAddress;