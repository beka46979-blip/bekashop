import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      navigate("/admin-login");
      return;
    }

    const data = localStorage.getItem("products");
    setProducts(data ? JSON.parse(data) : []);
  }, [navigate]);

  const addProduct = () => {
    if (!title || !price || !image) return;

    const newProduct = {
      id: Date.now(),
      title,
      price,
      image,
    };

    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    setTitle("");
    setPrice("");
    setImage("");
  };

  const deleteProduct = (id) => {
    const updated = products.filter((item) => item.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  return (
    <div className="admin">
      <div className="admin-box">
        <h2>Админ панель</h2>

        <input
          type="text"
          placeholder="Название товара"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onloadend = () => setImage(reader.result);
            reader.readAsDataURL(file);
          }}
        />

        {image && (
          <img
            src={image}
            alt="preview"
            className="admin-preview"
          />
        )}

        <button onClick={addProduct}>Добавить товар</button>

        <div className="admin-list">
          {products.map((item) => (
            <div key={item.id} className="admin-item">
              <span>
                {item.title} — {item.price} сом
              </span>
              <button onClick={() => deleteProduct(item.id)}>
                Удалить
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("adminAuth");
            navigate("/admin-login");
          }}
        >
          Выйти
        </button>
      </div>
    </div>
  );
}

export default Admin;