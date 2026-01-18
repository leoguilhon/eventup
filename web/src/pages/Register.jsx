import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Todos os campos são obrigatórios.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Informe um email válido.");
      return;
    }

    if (password.length < 4) {
      setError("A senha deve ter pelo menos 4 caracteres.");
      return;
    }

    setBusy(true);
    try {
      await register({ name, email, password });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err?.message || "Falha no cadastro.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth">
      <section className="auth__card">
        <h1 className="auth__title">Criar conta</h1>
        <p className="auth__subtitle">
          Cadastre-se para acessar a área interna.
        </p>

        <form onSubmit={onSubmit} className="auth__form">
          <div className="auth__field">
            <label>Nome</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              autoComplete="name"
            />
          </div>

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
              placeholder="mínimo 4 caracteres"
              autoComplete="new-password"
            />
          </div>

          {error && <p className="auth__error">{error}</p>}

          <button className="auth__btn" type="submit" disabled={busy}>
            {busy ? "Cadastrando..." : "Cadastrar"}
          </button>

          <p className="auth__hint">
            Já tem conta? <Link to="/login">Voltar para login</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
