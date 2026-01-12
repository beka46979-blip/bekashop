import NavItem from "./NavItem";

function Nav() {
  return (
    <nav>
			<NavItem title="Админка" to="/admin" />
      <NavItem title="Главная" to="/" />
      <NavItem title="Каталог" to="/catalog" />
      <NavItem title="Корзина" to="/cart" />
    </nav>
  );
}

export default Nav;