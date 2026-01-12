import { Link } from "react-router-dom";
import "../../styles/header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">ClothesShop</h1>
      <nav className="nav">
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/cart">Корзина</Link>
        <Link to="/admin">Админка</Link>
      </nav>
    </header>
  );
}

export default Header;