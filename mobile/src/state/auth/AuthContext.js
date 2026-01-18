import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getJSON, setJSON } from "../storage";

const AuthContext = createContext(null);

const KEYS = {
  token: "eventup_token",
  currentUser: "eventup_current_user", // { name, email }
  users: "eventup_users", // [{ name, email, password }]

  profilePhoto: "eventup_profile_photo", // uri da foto de perfil (do usuário logado)
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const subsKey = (email) => `eventup_subscriptions_${(email || "").toLowerCase()}`;
const photoKey = (email) => `eventup_profile_photo_${(email || "").toLowerCase()}`;

export function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const [myEvents, setMyEvents] = useState([]);
  const [profilePhotoUri, setProfilePhotoUri] = useState(null);

  useEffect(() => {
    (async () => {
      const savedToken = await getJSON(KEYS.token, null);
      const savedUser = await getJSON(KEYS.currentUser, null);

      if (savedToken && savedUser?.email) {
        setToken(savedToken);
        setUser(savedUser);

        const subs = await getJSON(subsKey(savedUser.email), []);
        setMyEvents(Array.isArray(subs) ? subs : []);

        const savedPhoto = await getJSON(photoKey(savedUser.email), null);
        setProfilePhotoUri(savedPhoto || null);
      }

      setLoading(false);
    })();
  }, []);

  const register = async ({ name, email, password }) => {
    if (!name || !email || !password) {
      throw new Error("Todos os campos são obrigatórios.");
    }
    if (!isValidEmail(email)) {
      throw new Error("Informe um email válido.");
    }
    if (String(password).length < 4) {
      throw new Error("A senha deve ter pelo menos 4 caracteres.");
    }

    const users = await getJSON(KEYS.users, []);
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error("Este email já está cadastrado.");
    }

    const newUser = { name: name.trim(), email: email.trim(), password: String(password) };
    await setJSON(KEYS.users, [...users, newUser]);

    // auto-login
    const fakeToken = `token_${Date.now()}`;
    await setJSON(KEYS.token, fakeToken);
    setToken(fakeToken);

    const safeUser = { name: newUser.name, email: newUser.email };
    await setJSON(KEYS.currentUser, safeUser);
    setUser(safeUser);

    // inscrições vazias
    await setJSON(subsKey(newUser.email), []);
    setMyEvents([]);

    // foto vazia
    await setJSON(photoKey(newUser.email), null);
    setProfilePhotoUri(null);
  };

  const login = async ({ email, password }) => {
    if (!email || !password) {
      throw new Error("Preencha todos os campos.");
    }
    if (!isValidEmail(email)) {
      throw new Error("Informe um email válido.");
    }

    const users = await getJSON(KEYS.users, []);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === String(password)
    );
    if (!found) {
      throw new Error("Email ou senha inválidos.");
    }

    const fakeToken = `token_${Date.now()}`;
    await setJSON(KEYS.token, fakeToken);
    setToken(fakeToken);

    const safeUser = { name: found.name, email: found.email };
    await setJSON(KEYS.currentUser, safeUser);
    setUser(safeUser);

    const subs = await getJSON(subsKey(found.email), []);
    setMyEvents(Array.isArray(subs) ? subs : []);

    const savedPhoto = await getJSON(photoKey(found.email), null);
    setProfilePhotoUri(savedPhoto || null);
  };

  const logout = async () => {
    await setJSON(KEYS.token, null);
    await setJSON(KEYS.currentUser, null);

    setToken(null);
    setUser(null);

    setMyEvents([]);
    setProfilePhotoUri(null);
  };

  const isSubscribed = (ev) => myEvents.some((e) => String(e.id) === String(ev.id));

  const subscribe = async (ev) => {
    if (!user?.email || !ev?.id) return;

    setMyEvents((prev) => {
      const already = prev.some((e) => String(e.id) === String(ev.id));
      const updated = already ? prev : [...prev, ev];
      setJSON(subsKey(user.email), updated);
      return updated;
    });
  };

  const unsubscribe = async (ev) => {
    if (!user?.email || !ev?.id) return;

    setMyEvents((prev) => {
      const updated = prev.filter((e) => String(e.id) !== String(ev.id));
      setJSON(subsKey(user.email), updated);
      return updated;
    });
  };

  // ✅ Foto de perfil (salva por usuário)
  const setProfilePhoto = async (uri) => {
    if (!user?.email) return;
    await setJSON(photoKey(user.email), uri || null);
    setProfilePhotoUri(uri || null);
  };

  const value = useMemo(
    () => ({
      loading,
      token,
      user,
      isAuthenticated: !!token,

      register,
      login,
      logout,

      myEvents,
      isSubscribed,
      subscribe,
      unsubscribe,

      profilePhotoUri,
      setProfilePhoto,
    }),
    [loading, token, user, myEvents, profilePhotoUri]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
