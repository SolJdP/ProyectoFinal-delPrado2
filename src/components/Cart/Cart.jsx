import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import CartItem from "./CartItem";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);

  if (cart.length === 0)
    return (
      <Typography variant="h6" sx={{ mt: 4, textAlign: "center" }}>
        Carrito vacío
      </Typography>
    );

  return (
    <Box sx={{ maxWidth: 800, margin: "auto", mt: 4 }}>
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      <Typography variant="h5" sx={{ mt: 2 }}>
        Total: ${totalPrice.toFixed(2)}
      </Typography>
      <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
        <Button variant="contained" color="error" onClick={clearCart}>
          Vaciar carrito
        </Button>
        <Button variant="contained" component={Link} to="/checkout">
          Finalizar compra
        </Button>
      </Box>
    </Box>
  );
};

export default Cart;
