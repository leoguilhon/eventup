import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function EventCard({ event, subscribed, onPressSubscribe, onPressRoute, showRemove }) {
  return (
    <View style={styles.card}>
      <View style={styles.media}>
        <Image source={{ uri: event.image }} style={styles.img} />
        <View style={styles.pill}>
          <Text style={styles.pillText}>{event.category}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.date}>
          {new Date(event.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })} ·{" "}
          {event.time}
        </Text>

        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.desc} numberOfLines={3}>
          {event.description}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.location} numberOfLines={2}>
            {event.location}
          </Text>

          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity style={styles.btn} onPress={onPressRoute}>
              <Text style={styles.btnText}>Ver rota</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.btn,
                showRemove
                  ? styles.btnDanger
                  : subscribed
                  ? styles.btnSubscribed
                  : styles.btnPrimary,
              ]}
              onPress={onPressSubscribe}
            >
              <Text style={styles.btnText}>
                {showRemove ? "Remover" : subscribed ? "Inscrito" : "Inscrever-se"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0f2346",
    borderColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 14,
  },
  media: { height: 170, backgroundColor: "#081427" },
  img: { width: "100%", height: "100%" },
  pill: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  pillText: { color: "#eaf7ff", fontWeight: "800", fontSize: 12, textTransform: "uppercase" },

  body: { padding: 14, gap: 6 },
  date: { color: "rgba(255,255,255,0.75)", fontSize: 13 },
  title: { color: "#fff", fontWeight: "900", fontSize: 16 },
  desc: { color: "#cfe1ff", lineHeight: 18 },

  metaRow: { marginTop: 8, gap: 10 },
  location: {
    color: "#d8e9ff",
    borderColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderStyle: "dashed",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },

  btn: {
    borderColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  btnText: { color: "#fff", fontWeight: "800" },
  btnPrimary: { backgroundColor: "rgba(0,138,197,0.18)", borderColor: "rgba(0,138,197,0.28)" },
  btnSubscribed: { backgroundColor: "rgba(125,255,175,0.14)", borderColor: "rgba(125,255,175,0.26)" },
  btnDanger: { backgroundColor: "rgba(255,154,154,0.12)", borderColor: "rgba(255,154,154,0.22)" },
});
