import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

export default function Header() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header__content">
        {/* LADO ESQUERDO */}

        <Link to="/" className="logo logo--link">
          EventUP
        </Link>

        {/* LADO DIREITO */}
        <nav className="nav nav--right">
          <Link to="/">Eventos</Link>
          <Link to="/equipe">Nossa Equipe</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard">Meus Eventos</Link>

              {/* 👋 Saudação */}
              <span className="nav__user">
                Olá, <strong>{user?.name}</strong>
              </span>

              {/* 🚪 Logout */}
              <button className="btn-logout" onClick={handleLogout}>
                Sair
              </button>
            </>
          ) : (
            <Link to="/login">Entrar</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
