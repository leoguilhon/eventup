import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Informe um email válido.");
      return;
    }

    setBusy(true);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.message || "Falha no login.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth">
      <section className="auth__card">
        <h1 className="auth__title">Bem-vindo</h1>
        <p className="auth__subtitle">
          Entre para acessar sua área interna e seus eventos.
        </p>

        <form onSubmit={onSubmit} className="auth__form">
          <div className="auth__field">
            <label>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@exemplo.com"
              autoComplete="email"
            />
          </div>

          <div className="auth__field">
            <label>Senha</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error && <p className="auth__error">{error}</p>}

          <button className="auth__btn" type="submit" disabled={busy}>
            {busy ? "Entrando..." : "Entrar"}
          </button>

          <p className="auth__hint">
            Não tem conta? <Link to="/cadastro">Criar cadastro</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
