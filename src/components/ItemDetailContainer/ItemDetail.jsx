import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import ItemCount from "./ItemCount";

const ItemDetail = ({ product, addedToCart, onAdd }) => {
  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 4, p: 2 }}>
      <CardMedia
        component="img"
        height="350"
        image={product.image}
        alt={product.title}
      />
      <CardContent>
        <Typography variant="h5">{product.title}</Typography>
        <Typography variant="body1" sx={{ my: 2 }}>
          {product.description}
        </Typography>
        <Typography variant="h6" color="primary">
          ${product.price}
        </Typography>

        {!addedToCart ? (
          <ItemCount stock={product.stock} initial={1} onAdd={onAdd} />
        ) : (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" color="success.main">
              ¡Agregado al carrito!
            </Typography>
            <Button href="/cart" variant="contained" sx={{ mt: 1 }}>
              Ver carrito
            </Button>
          </Box>
        )}

        {product.stock === 0 && (
          <Typography color="error" sx={{ mt: 2 }}>
            Producto sin stock
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default ItemDetail;
