import { Link } from "react-router-dom";

function NavItem({ title, to }) {
  return <Link to={to}>{title}</Link>;
}

export default NavItem;