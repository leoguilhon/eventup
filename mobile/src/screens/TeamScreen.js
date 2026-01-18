import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TEAM } from "../data/team";

export default function TeamScreen() {
  const insets = useSafeAreaInsets();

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
        <Text style={{ color: "#fff", fontSize: 22, fontWeight: "900" }}>
          Nossa Equipe
        </Text>
        <Text style={{ color: "rgba(255,255,255,0.75)", marginTop: 6 }}>
          Pessoas que colaboram para a curadoria e organização dos eventos.
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 90 }}>
        {TEAM.map((p) => (
          <View
            key={p.id}
            style={{
              backgroundColor: "#0f2346",
              borderColor: "rgba(255,255,255,0.08)",
              borderWidth: 1,
              borderRadius: 16,
              overflow: "hidden",
              marginBottom: 14,
            }}
          >
            <Image source={{ uri: p.image }} style={{ width: "100%", height: 220 }} />
            <View style={{ padding: 14 }}>
              <Text style={{ color: "#fff", fontWeight: "900", fontSize: 16 }}>
                {p.name}
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.75)", marginTop: 4 }}>
                {p.role}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
