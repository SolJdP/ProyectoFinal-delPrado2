import React from "react";
import { Link } from "react-router-dom";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";

const Item = ({ product }) => {
  return (
    <Card>
      <CardMedia
        component="img"
        height="180"
        image={product.image}
        alt={product.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {product.description}
        </Typography>
        <Typography variant="subtitle1" color="primary" sx={{ mt: 1 }}>
          ${product.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          component={Link}
          to={`/product/${product.id}`}
          variant="contained"
          color="primary"
        >
          Ver Detalle
        </Button>
      </CardActions>
    </Card>
  );
};

export default Item;
