import { useState, useEffect } from "react";
import productsData from "../data/products"; // products массиви

function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productsData); // массивди stateке коюу
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Товар корзинага кошулду");
  };

  return (
    <div className="catalog">
      <div className="catalog-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            {item.image && <img src={item.image} alt={item.name} />}
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>{item.price} сом</p>
            <button onClick={() => addToCart(item)}>В корзину</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalog;