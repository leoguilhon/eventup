import React from "react";
import { View, Text, ScrollView, Linking, Image, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../state/auth/AuthContext";
import EventCard from "../components/EventCard";

export default function MyEventsScreen() {
  const insets = useSafeAreaInsets();
  const nav = useNavigation();

  const { user, myEvents, unsubscribe, profilePhotoUri } = useAuth();

  const openRoute = (location) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      location
    )}`;
    Linking.openURL(url);
  };

  const initial = (user?.name || "U").slice(0, 1).toUpperCase();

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
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            {profilePhotoUri ? (
              <Image
                source={{ uri: profilePhotoUri }}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.25)",
                }}
              />
            ) : (
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: "rgba(111,184,255,0.18)",
                  borderWidth: 1,
                  borderColor: "rgba(111,184,255,0.28)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ color: "#6FB8FF", fontWeight: "900" }}>{initial}</Text>
              </View>
            )}

            <View>
              <Text style={{ color: "#fff", fontSize: 20, fontWeight: "900" }}>
                Meus Eventos
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.75)", marginTop: 2 }}>
                Inscrições de {user?.name}
              </Text>
            </View>
          </View>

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
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 90 }}>
        {myEvents.length === 0 ? (
          <Text style={{ color: "rgba(255,255,255,0.75)" }}>
            Você ainda não está inscrito em nenhum evento.
          </Text>
        ) : (
          myEvents.map((ev) => (
            <EventCard
              key={String(ev.id)}
              event={ev}
              subscribed
              showRemove
              onPressRoute={() => openRoute(ev.location)}
              onPressSubscribe={() => unsubscribe(ev)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}
