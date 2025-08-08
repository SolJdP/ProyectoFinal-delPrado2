import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Badge } from "@mui/material";

const CartWidget = ({ totalQuantity }) => {
  return (
    <Badge badgeContent={totalQuantity} color="secondary">
      <ShoppingCartIcon fontSize="large" />
    </Badge>
  );
};

export default CartWidget;
