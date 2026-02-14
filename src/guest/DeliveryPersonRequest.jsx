import React, { useState } from "react";
import axios from "axios";
import { Button, TextField, Typography, Box, Paper, FormControl, FormLabel, Input } from "@mui/material";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[3],
  maxWidth: 600,
  margin: '2rem auto',
}));

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  whiteSpace: 'nowrap',
  width: 1,
});

const DeliveryPersonRequest = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    a_proof: null,
    photo: null,
  });
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name } = e.target;
    setFormData({ 
      ...formData, 
      [name]: e.target.files[0],
      [`${name}_name`]: e.target.files[0]?.name || ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("password", formData.password);
    form.append("a_proof", formData.a_proof);
    form.append("photo", formData.photo);

    try {
      const response = await axios.post(
        "http://localhost:5000/delivery-person-request", 
        form, 
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setMessage({ text: response.data.message, type: "success" });
      // Reset form on success
      setFormData({
        name: "",
        email: "",
        password: "",
        a_proof: null,
        photo: null,
        a_proof_name: "",
        photo_name: ""
      });
    } catch (err) {
      console.error(err);
      setMessage({ 
        text: err.response?.data?.message || "An error occurred. Please try again.", 
        type: "error" 
      });
    }
  };

  return (
    <StyledPaper elevation={3}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Delivery Partner Application
      </Typography>
      
      {message.text && (
        <Typography 
          color={message.type === "success" ? "success.main" : "error"}
          align="center"
          sx={{ mb: 3 }}
        >
          {message.text}
        </Typography>
      )}

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        <TextField
          fullWidth
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          margin="normal"
          required
        />
        
        <TextField
          fullWidth
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          margin="normal"
          required
        />
        
        <TextField
          fullWidth
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          margin="normal"
          required
        />

        <FormControl fullWidth margin="normal">
          <FormLabel component="legend">Address Proof Document</FormLabel>
          <Button
            component="label"
            variant="outlined"
            startIcon={<CloudUploadIcon />}
            sx={{ mt: 1 }}
          >
            Upload Address Proof
            <VisuallyHiddenInput 
              type="file" 
              name="a_proof" 
              onChange={handleFileChange} 
              required 
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </Button>
          {formData.a_proof_name && (
            <Typography variant="caption" display="block" sx={{ mt: 1 }}>
              Selected: {formData.a_proof_name}
            </Typography>
          )}
          <Typography variant="caption" color="text.secondary">
            (PDF, JPG, or PNG, max 5MB)
          </Typography>
        </FormControl>

        <FormControl fullWidth margin="normal">
          <FormLabel component="legend">Profile Photo</FormLabel>
          <Button
            component="label"
            variant="outlined"
            startIcon={<CloudUploadIcon />}
            sx={{ mt: 1 }}
          >
            Upload Photo
            <VisuallyHiddenInput 
              type="file" 
              name="photo" 
              onChange={handleFileChange} 
              required 
              accept=".jpg,.jpeg,.png"
            />
          </Button>
          {formData.photo_name && (
            <Typography variant="caption" display="block" sx={{ mt: 1 }}>
              Selected: {formData.photo_name}
            </Typography>
          )}
          <Typography variant="caption" color="text.secondary">
            (JPG or PNG, max 5MB)
          </Typography>
        </FormControl>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          size="large"
          sx={{ mt: 3, mb: 2, py: 1.5 }}
        >
          Submit Application
        </Button>

        <Typography variant="body2" color="text.secondary" align="center">
          By submitting this form, you agree to our terms and conditions.
        </Typography>
      </Box>
    </StyledPaper>
  );
};

export default DeliveryPersonRequest;