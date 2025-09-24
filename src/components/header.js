import { Link } from "react-router-dom";
import "../App.css";

const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <h1 className="logo">Portafolio | Aseguramiento</h1>
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/projects">Proyectos</Link>
          <Link to="/tests">Pruebas</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
