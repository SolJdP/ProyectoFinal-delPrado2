import React, { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { db } from "../../firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { TextField, Button, Box, Typography } from "@mui/material";

const CheckoutForm = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);

  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const order = {
      buyer,
      items: cart,
      total: totalPrice,
      date: new Date(),
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), order);
      setOrderId(docRef.id);
      clearCart();
    } catch (error) {
      console.error("Error al crear la orden: ", error);
    } finally {
      setLoading(false);
    }
  };

  if (orderId)
    return (
      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="h5" color="success.main">
          ¡Compra confirmada!
        </Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Su número de orden es: <strong>{orderId}</strong>
        </Typography>
      </Box>
    );

  if (cart.length === 0)
    return (
      <Typography variant="h6" sx={{ mt: 4, textAlign: "center" }}>
        Carrito vacío
      </Typography>
    );

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 4,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <TextField
        label="Nombre completo"
        name="name"
        value={buyer.name}
        onChange={handleChange}
        required
      />
      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        value={buyer.email}
        onChange={handleChange}
        required
      />
      <TextField
        label="Teléfono"
        name="phone"
        value={buyer.phone}
        onChange={handleChange}
        required
      />
      <Button variant="contained" type="submit" disabled={loading}>
        {loading ? "Procesando..." : "Confirmar compra"}
      </Button>
    </Box>
  );
};

export default CheckoutForm;
