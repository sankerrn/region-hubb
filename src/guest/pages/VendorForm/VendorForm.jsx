import React, { useState } from "react";
import { 
  TextField, 
  Button, 
  Container, 
  Typography, 
  Box, 
  Grid, 
  Paper,
  InputAdornment,
  IconButton,
  FormControl,
  FormLabel,
  FormHelperText
} from "@mui/material";
import { Visibility, VisibilityOff, CloudUpload } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import axios from "axios";

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: "12px",
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
}));

const StyledButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.5),
  fontSize: "1rem",
  fontWeight: 600,
  textTransform: "none",
  borderRadius: "8px",
}));

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
  width: 1,
});

const VendorForm = () => {
  const [vendorData, setVendorData] = useState({
    vendor_name: "",
    vendor_email: "",
    vendor_password: "",
    vendor_address: "",
    vendor_pincode: "",
    vendor_status: "requested",
    vendor_photo: null,
    vendor_proof: null,
    vendor_lat: "",
    vendor_lon: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === "file") {
      setVendorData({ ...vendorData, [name]: e.target.files[0] });
    } else {
      setVendorData({ ...vendorData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      for (const key in vendorData) {
        formData.append(key, vendorData[key]);
      }
      
      const response = await axios.post("http://localhost:5000/vendor-request", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      setMessage({ text: response.data.message, type: "success" });
      setVendorData({
        vendor_name: "",
        vendor_email: "",
        vendor_password: "",
        vendor_address: "",
        vendor_pincode: "",
        vendor_status: "requested",
        vendor_photo: null,
        vendor_proof: null,
        vendor_lat: "",
        vendor_lon: "",
      });
    } catch (err) {
      console.error(err);
      setMessage({ 
        text: err.response?.data?.message || "Registration failed. Please try again.", 
        type: "error" 
      });
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <StyledPaper>
        <Box sx={{ maxWidth: 800, mx: "auto" }}>
          <Typography 
            variant="h4" 
            align="center" 
            sx={{ 
              mb: 4,
              fontWeight: 700,
              color: "primary.main"
            }}
          >
            Become a Vendor
          </Typography>
          
          <Typography 
            variant="body1" 
            align="center" 
            sx={{ mb: 4, color: "text.secondary" }}
          >
            Join our marketplace and start selling your products to thousands of customers
          </Typography>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Business Name"
                  name="vendor_name"
                  value={vendorData.vendor_name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Business Email"
                  name="vendor_email"
                  type="email"
                  value={vendorData.vendor_email}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Password"
                  name="vendor_password"
                  type={showPassword ? "text" : "password"}
                  value={vendorData.vendor_password}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Pincode"
                  name="vendor_pincode"
                  value={vendorData.vendor_pincode}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Business Address"
                  name="vendor_address"
                  value={vendorData.vendor_address}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  multiline
                  rows={3}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Latitude"
                  name="vendor_lat"
                  value={vendorData.vendor_lat}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  type="number"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Longitude"
                  name="vendor_lon"
                  value={vendorData.vendor_lon}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  type="number"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <FormLabel component="legend">Business Logo</FormLabel>
                  <StyledButton
                    component="label"
                    variant="outlined"
                    startIcon={<CloudUpload />}
                    sx={{ mt: 1 }}
                  >
                    Upload file
                    <VisuallyHiddenInput 
                      type="file" 
                      name="vendor_photo" 
                      onChange={handleChange} 
                      required 
                    />
                  </StyledButton>
                  <FormHelperText>JPEG or PNG, max 5MB</FormHelperText>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <FormLabel component="legend">Business License/Proof</FormLabel>
                  <StyledButton
                    component="label"
                    variant="outlined"
                    startIcon={<CloudUpload />}
                    sx={{ mt: 1 }}
                  >
                    Upload file
                    <VisuallyHiddenInput 
                      type="file" 
                      name="vendor_proof" 
                      onChange={handleChange} 
                      required 
                    />
                  </StyledButton>
                  <FormHelperText>PDF, JPEG or PNG, max 5MB</FormHelperText>
                </FormControl>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
              <StyledButton
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                sx={{ px: 6 }}
              >
                Submit Application
              </StyledButton>
            </Box>
          </form>

          {message.text && (
            <Typography
              variant="body1"
              align="center"
              sx={{ 
                mt: 3,
                color: message.type === "success" ? "success.main" : "error.main",
                fontWeight: 500
              }}
            >
              {message.text}
            </Typography>
          )}
        </Box>
      </StyledPaper>
    </Container>
  );
};

export default VendorForm;