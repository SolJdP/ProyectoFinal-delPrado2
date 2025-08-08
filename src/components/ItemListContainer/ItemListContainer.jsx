import React, { useEffect, useState } from "react";
import ItemList from "./ItemList";
import { db } from "../../firebase/config";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

const ItemListContainer = ({ categoryId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const productsRef = collection(db, "products");

    let q;
    if (categoryId) {
      q = query(productsRef, where("category", "==", categoryId));
    } else {
      q = productsRef;
    }

    getDocs(q)
      .then((snapshot) => {
        const productsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsData);
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <p>Cargando productos...</p>;

  return <ItemList products={products} />;
};

export default ItemListContainer;
