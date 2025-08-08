import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import CartWidget from "./CartWidget";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const NavBar = () => {
  const { totalQuantity } = useContext(CartContext);

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            ArteSupplies
          </Link>
        </Typography>

        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/category/pinceles">
          Pinceles
        </Button>
        <Button color="inherit" component={Link} to="/category/pinturas">
          Pinturas
        </Button>

        <Box sx={{ ml: 2 }}>
          <Link to="/cart" style={{ color: "inherit", textDecoration: "none" }}>
            <CartWidget totalQuantity={totalQuantity} />
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
