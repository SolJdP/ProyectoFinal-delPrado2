import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Box, Typography, Button } from "@mui/material";

const CartItem = ({ item }) => {
  const { removeItem } = useContext(CartContext);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid #ccc",
        py: 2,
        gap: 2,
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{ width: 80, height: 80, objectFit: "cover" }}
      />
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1">{item.title}</Typography>
        <Typography variant="body2">
          Cantidad: {item.quantity} | Subtotal: ${(item.price * item.quantity).toFixed(2)}
        </Typography>
      </Box>
      <Button variant="outlined" color="error" onClick={() => removeItem(item.id)}>
        Eliminar
      </Button>
    </Box>
  );
};

export default CartItem;
