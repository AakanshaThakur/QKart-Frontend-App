import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {Button, Stack, Avatar} from "@mui/material";
import heroImage from "../assets/hero_image.png";
import Box from "@mui/material/Box";
import React from "react";
import { useHistory } from "react-router-dom";

import "./Header.css";

const Header = ({ children, hasHiddenAuthButtons}) => {
  const history = useHistory();
  const username = localStorage.getItem("username") || "";
  const isLoggedIn = Boolean(username);

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("token");
    localStorage.removeItem("balance");
    history.push("/");
    window.location.reload();
  };

    return (
      <Box className="header">
        <Box className="header-title">
            <img src="logo_light.svg" alt="QKart-icon" onClick={() => history.push("/")} />
        </Box>
        {children && <Box className="search-container">{children}</Box>}
        {hasHiddenAuthButtons ? (
          <Button className="explore-button"
          startIcon={<ArrowBackIcon />}
          variant="text"
          onClick={() => history.push("/")}
        >
          Back to explore
        </Button>
        ) : isLoggedIn ? (
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src={heroImage} alt={username} />
            <p>{username}</p>
            <Button variant="contained" onClick={handleLogout}>
              LOGOUT
            </Button>
          </Stack>
         ) : (
          <Stack direction="row" spacing={2}>
            <Button variant="text"  onClick={() => history.push("/login")}>
              LOGIN
            </Button>
            <Button variant="contained"
            onClick={() => history.push("/register")}>
              REGISTER
            </Button>

          </Stack>
         )}
      </Box>
    );
};

export default Header;
