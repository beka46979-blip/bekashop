import { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("cart");
    setCart(data ? JSON.parse(data) : []);
  }, []);

  const removeItem = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="cart">
  <div className="cart-list">
    {cart.map((item) => (
      <div className="cart-item" key={item.id}>
        <img src={item.image} alt={item.title} />
        <h3>{item.title}</h3>
        <p>{item.price} сом</p>
        <p>Количество: {item.count}</p>
        <button onClick={() => removeFromCart(item.id)}>Удалить</button>
      </div>
    ))}
  </div>
</div>
  );
}

export default Cart;