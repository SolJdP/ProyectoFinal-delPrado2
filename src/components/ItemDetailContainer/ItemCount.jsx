import React, { useState } from "react";
import { Button, Box, Typography } from "@mui/material";

const ItemCount = ({ stock, initial, onAdd }) => {
  const [count, setCount] = useState(initial);

  const handleDecrease = () => {
    if (count > 1) setCount(count - 1);
  };

  const handleIncrease = () => {
    if (count < stock) setCount(count + 1);
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
      <Button variant="outlined" onClick={handleDecrease} disabled={count <= 1}>
        -
      </Button>
      <Typography>{count}</Typography>
      <Button
        variant="outlined"
        onClick={handleIncrease}
        disabled={count >= stock}
      >
        +
      </Button>
      <Button
        variant="contained"
        onClick={() => onAdd(count)}
        disabled={stock === 0}
      >
        Agregar al carrito
      </Button>
    </Box>
  );
};

export default ItemCount;
