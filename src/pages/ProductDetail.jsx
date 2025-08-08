import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";
import ItemDetail from "../components/ItemDetailContainer/ItemDetail";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    setLoading(true);
    const docRef = doc(db, "products", productId);

    getDoc(docRef).then((docSnap) => {
      if (docSnap.exists()) {
        setProduct({ id: docSnap.id, ...docSnap.data() });
      } else {
        setProduct(null);
      }
      setLoading(false);
    });
  }, [productId]);

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAddedToCart(true);
  };

  if (loading) return <p>Cargando producto...</p>;

  if (!product) return <p>Producto no encontrado</p>;

  return (
    <ItemDetail product={product} addedToCart={addedToCart} onAdd={handleAdd} />
  );
};

export default ProductDetail;
