import React from "react";
import EventCard from "./EventCard";

export default function EventList({ events, onSubscribeClick, isSubscribed }) {
  if (!events || events.length === 0) {
    return (
      <p className="muted" style={{ padding: "0 1rem" }}>
        Nenhum evento encontrado — tente ajustar os filtros.
      </p>
    );
  }

  return (
    <section role="list" className="event-list">
      {events.map((e) => (
        <EventCard
          key={String(e.id)}
          {...e}
          subscribed={isSubscribed ? isSubscribed(e) : false}
          onSubscribeClick={onSubscribeClick}
        />
      ))}
    </section>
  );
}
