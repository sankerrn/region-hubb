import React from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: "#fff",
  color: "#000",
  boxShadow: "none",
  borderBottom: "1px solid #ddd",
  padding: theme.spacing(0, 4),
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.5rem",
  letterSpacing: "-0.5px",
  color: "#000",
  marginRight: theme.spacing(4),
}));

const NavButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 500,
  fontSize: "1rem",
  color: "#000",
  margin: theme.spacing(0, 1),
  "&:hover": {
    backgroundColor: "transparent",
    color: "#333",
  },
}));

const FilledButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 500,
  fontSize: "1rem",
  backgroundColor: "#000",
  color: "#fff",
  marginLeft: theme.spacing(2),
  borderRadius: "8px",
  boxShadow: "none",
  padding: "6px 16px",
  "&:hover": {
    backgroundColor: "#333",
    boxShadow: "none",
  },
}));

const Navbar = () => {
  return (
    <StyledAppBar position="static">
      <Toolbar disableGutters>
        <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <LogoText variant="h6">
              RegionHub
            </LogoText>
          </Link>

          
        </Box>

        <Box sx={{ display: "flex" }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <NavButton disableRipple>Login</NavButton>
          </Link>
          <Link to="/guest/login" style={{ textDecoration: "none" }}>
            <FilledButton disableRipple>Register</FilledButton>
          </Link>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Navbar;
