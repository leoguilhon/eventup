import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../state/auth/AuthContext";
import { useNavigation } from "@react-navigation/native";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const nav = useNavigation();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setError("");

    if (!name || !email || !password) return setError("Todos os campos são obrigatórios.");
    if (!isValidEmail(email)) return setError("Informe um email válido.");

    setBusy(true);
    try {
      await register({ name, email, password });
      nav.navigate("Tabs");
    } catch (e) {
      setError(e?.message || "Falha no cadastro.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0b162f" }}>
      {/* Header Safe Area */}
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 16,
          paddingBottom: 12,
          borderBottomColor: "rgba(255,255,255,0.08)",
          borderBottomWidth: 1,
          backgroundColor: "#07172e",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 22, fontWeight: "900" }}>Cadastro</Text>
        <Text style={{ color: "rgba(255,255,255,0.75)", marginTop: 6 }}>
          Crie sua conta para se inscrever nos eventos.
        </Text>
      </View>

      <View style={{ padding: 16, gap: 10 }}>
        <TextInput value={name} onChangeText={setName} placeholder="Nome" placeholderTextColor="rgba(255,255,255,0.5)" style={input} />
        <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor="rgba(255,255,255,0.5)" style={input} autoCapitalize="none" />
        <TextInput value={password} onChangeText={setPassword} placeholder="Senha" placeholderTextColor="rgba(255,255,255,0.5)" style={input} secureTextEntry />

        {error ? <Text style={{ color: "#ffb3b3" }}>{error}</Text> : null}

        <TouchableOpacity onPress={onSubmit} disabled={busy} style={[btnPrimary, busy && { opacity: 0.7 }]}>
          <Text style={{ color: "#fff", fontWeight: "900" }}>{busy ? "Criando..." : "Criar conta"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate("Login")} style={{ marginTop: 6 }}>
          <Text style={{ color: "#6FB8FF", fontWeight: "900" }}>Já tenho conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const input = {
  color: "#fff",
  backgroundColor: "rgba(255,255,255,0.06)",
  borderColor: "rgba(255,255,255,0.12)",
  borderWidth: 1,
  borderRadius: 12,
  paddingVertical: 12,
  paddingHorizontal: 12,
};

const btnPrimary = {
  backgroundColor: "#008AC5",
  paddingVertical: 12,
  paddingHorizontal: 14,
  borderRadius: 12,
  alignItems: "center",
};
