import React from "react";
import { View, Text } from "react-native";
import EventCard from "./EventCard";

export default function EventList({ events, renderItemEmpty, ...cardProps }) {
  if (!events || events.length === 0) {
    return (
      <View style={{ paddingVertical: 12 }}>
        <Text style={{ color: "rgba(255,255,255,0.75)" }}>
          {renderItemEmpty || "Nenhum evento encontrado."}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ paddingTop: 12 }}>
      {events.map((e) => (
        <EventCard key={String(e.id)} event={e} {...cardProps} />
      ))}
    </View>
  );
}
