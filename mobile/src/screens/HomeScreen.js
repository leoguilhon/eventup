import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Linking,
  ScrollView,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EVENTS } from "../data/events";
import { useAuth } from "../state/auth/AuthContext";
import EventCard from "../components/EventCard";

export default function HomeScreen() {
  const nav = useNavigation();
  const insets = useSafeAreaInsets();

  const {
    isAuthenticated,
    user,
    logout,
    isSubscribed,
    subscribe,
    unsubscribe,
    profilePhotoUri,
  } = useAuth();

  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return EVENTS;

    return EVENTS.filter(
      (e) =>
        e.title.toLowerCase().includes(query) ||
        e.location.toLowerCase().includes(query) ||
        e.category.toLowerCase().includes(query)
    );
  }, [q]);

  const openRoute = (location) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      location
    )}`;
    Linking.openURL(url);
  };

  const onSubscribeToggle = (ev) => {
    if (!isAuthenticated) {
      nav.navigate("Login");
      return;
    }
    if (isSubscribed(ev)) unsubscribe(ev);
    else subscribe(ev);
  };

  const initial = (user?.name || "U").slice(0, 1).toUpperCase();

  return (
    <View style={{ flex: 1, backgroundColor: "#0b162f" }}>
      {/* Header (Safe Area) */}
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 16,
          paddingBottom: 10,
          borderBottomColor: "rgba(255,255,255,0.08)",
          borderBottomWidth: 1,
          backgroundColor: "#07172e",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <Text style={{ color: "#e8f2ff", fontSize: 20, fontWeight: "900" }}>
            EventUP
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            {isAuthenticated ? (
              <>
                {/* ✅ Avatar (foto ou inicial) */}
                {profilePhotoUri ? (
                  <Image
                    source={{ uri: profilePhotoUri }}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      borderWidth: 1,
                      borderColor: "rgba(255,255,255,0.25)",
                      marginRight: 2,
                    }}
                  />
                ) : (
                  <View
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      backgroundColor: "rgba(111,184,255,0.18)",
                      borderWidth: 1,
                      borderColor: "rgba(111,184,255,0.28)",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 2,
                    }}
                  >
                    <Text style={{ color: "#6FB8FF", fontWeight: "900" }}>
                      {initial}
                    </Text>
                  </View>
                )}

                <Text style={{ color: "rgba(255,255,255,0.85)" }}>
                  Olá,{" "}
                  <Text style={{ fontWeight: "900", color: "#fff" }}>
                    {user?.name}
                  </Text>
                </Text>

                <TouchableOpacity
                  onPress={() => nav.navigate("FotoPerfil")}
                  style={{
                    borderColor: "rgba(111,184,255,0.28)",
                    borderWidth: 1,
                    paddingVertical: 6,
                    paddingHorizontal: 10,
                    borderRadius: 10,
                    backgroundColor: "rgba(111,184,255,0.10)",
                  }}
                >
                  <Text style={{ color: "#6FB8FF", fontWeight: "900" }}>
                    {profilePhotoUri ? "Editar foto" : "Foto"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={logout}
                  style={{
                    borderColor: "rgba(255,255,255,0.22)",
                    borderWidth: 1,
                    paddingVertical: 6,
                    paddingHorizontal: 10,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ color: "#cfe4ff", fontWeight: "800" }}>
                    Sair
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity onPress={() => nav.navigate("Login")}>
                <Text style={{ color: "#6FB8FF", fontWeight: "900" }}>
                  Entrar
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Busca */}
        <View style={{ marginTop: 10, flexDirection: "row", gap: 10 }}>
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Buscar por nome, local ou categoria..."
            placeholderTextColor="rgba(255,255,255,0.5)"
            style={{
              flex: 1,
              color: "#fff",
              backgroundColor: "rgba(255,255,255,0.06)",
              borderColor: "rgba(255,255,255,0.10)",
              borderWidth: 1,
              borderRadius: 12,
              paddingVertical: 10,
              paddingHorizontal: 12,
            }}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 90 }}>
        {filtered.length === 0 ? (
          <Text style={{ color: "rgba(255,255,255,0.75)" }}>
            Nenhum evento encontrado — tente ajustar a busca.
          </Text>
        ) : (
          filtered.map((ev) => {
            const subscribed = isAuthenticated ? isSubscribed(ev) : false;

            return (
              <EventCard
                key={String(ev.id)}
                event={ev}
                subscribed={subscribed}
                onPressRoute={() => openRoute(ev.location)}
                onPressSubscribe={() => onSubscribeToggle(ev)}
              />
            );
          })
        )}
      </ScrollView>
    </View>
  );
}
