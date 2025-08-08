import React from "react";
import Item from "./Item";
import { Grid } from "@mui/material";

const ItemList = ({ products }) => {
  return (
    <Grid container spacing={3} sx={{ padding: 3 }}>
      {products.map((product) => (
        <Grid key={product.id} sx={{ width: { xs: '100%', sm: '50%', md: '33.33%', lg: '25%' } }}>
          <Item product={product} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ItemList;
