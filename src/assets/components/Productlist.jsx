// src/assets/components/ProductList.jsx
import React, { useEffect, useState } from "react";
import  fetchProducts  from "../components/DataSource/ProductsApi";
import ProductCard from "./ProductCard";

function ProductList({ onAddToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Products (Flipkart/Amazon Style)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
