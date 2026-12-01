import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header-brand" aria-label="WEDATA - ir para Meu perfil">
        <img
          src="/logo-wedata.png"
          alt="Logo WEDATA"
          className="header-logo"
        />
      </NavLink>

      <nav aria-label="Navegação principal">
        <NavLink to="/" end className="nav-link">
          Meu perfil
        </NavLink>
        <NavLink to="/perfis" className="nav-link">
          Outros perfis
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
