import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);

const TOKEN_KEY = "eventup_token";
const CURRENT_USER_KEY = "eventup_current_user"; // { name, email }
const USERS_KEY = "eventup_users"; // [{ name, email, password }]

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function subsKey(email) {
  return `eventup_subscriptions_${(email || "").toLowerCase()}`;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null); // { name, email }
  const [loading, setLoading] = useState(true);

  const [myEvents, setMyEvents] = useState([]);

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    const savedUser = readJSON(CURRENT_USER_KEY, null);

    if (savedToken && savedUser?.email) {
      setToken(savedToken);
      setUser(savedUser);
      setMyEvents(readJSON(subsKey(savedUser.email), []));
    }

    setLoading(false);
  }, []);

  const login = async ({ email, password }) => {
    if (!email || !password) throw new Error("Preencha todos os campos.");
    if (!isValidEmail(email)) throw new Error("Informe um email válido.");

    const users = readJSON(USERS_KEY, []);
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!found) throw new Error("Email ou senha inválidos.");

    const fakeToken = `token_${Date.now()}`;
    localStorage.setItem(TOKEN_KEY, fakeToken);
    setToken(fakeToken);

    const safeUser = { name: found.name, email: found.email };
    writeJSON(CURRENT_USER_KEY, safeUser);
    setUser(safeUser);

    setMyEvents(readJSON(subsKey(found.email), []));
  };

  const register = async ({ name, email, password }) => {
    if (!name || !email || !password)
      throw new Error("Todos os campos são obrigatórios.");
    if (!isValidEmail(email)) throw new Error("Informe um email válido.");
    if (password.length < 4)
      throw new Error("A senha deve ter pelo menos 4 caracteres.");

    const users = readJSON(USERS_KEY, []);
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) throw new Error("Este email já está cadastrado.");

    const newUser = { name: name.trim(), email: email.trim(), password };
    writeJSON(USERS_KEY, [...users, newUser]);

    // auto-login
    const fakeToken = `token_${Date.now()}`;
    localStorage.setItem(TOKEN_KEY, fakeToken);
    setToken(fakeToken);

    const safeUser = { name: newUser.name, email: newUser.email };
    writeJSON(CURRENT_USER_KEY, safeUser);
    setUser(safeUser);

    setMyEvents(readJSON(subsKey(newUser.email), []));
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
    setToken(null);
    setUser(null);
    setMyEvents([]);
  };

  // --------- inscrições (por usuário) ----------
  const isSubscribed = (ev) => {
    if (!ev) return false;
    return myEvents.some((e) => String(e.id) === String(ev.id));
  };

  const subscribe = (ev) => {
    if (!user?.email || !ev?.id) return;

    setMyEvents((prev) => {
      const already = prev.some((e) => String(e.id) === String(ev.id));
      const updated = already ? prev : [...prev, ev];
      writeJSON(subsKey(user.email), updated);
      return updated;
    });
  };

  const unsubscribe = (ev) => {
    if (!user?.email || !ev?.id) return;

    setMyEvents((prev) => {
      const updated = prev.filter((e) => String(e.id) !== String(ev.id));
      writeJSON(subsKey(user.email), updated);
      return updated;
    });
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: !!token,

      login,
      register,
      logout,

      myEvents,
      isSubscribed,
      subscribe,
      unsubscribe,
    }),
    [token, user, loading, myEvents]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
