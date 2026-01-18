import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

import FilterBar from "../components/FilterBar";
import EventList from "../components/EventList";

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isSubscribed, subscribe, unsubscribe } = useAuth();

  const [events, setEvents] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [when, setWhen] = useState("upcoming");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/events.json")
      .then((res) => res.json())
      .then((data) => {
        setEvents(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar eventos:", err);
        setEvents([]);
        setLoading(false);
      });
  }, []);

  const filteredEvents = useMemo(() => {
    const today = new Date();

    return events.filter((ev) => {
      const matchesSearch =
        ev.title.toLowerCase().includes(q.toLowerCase()) ||
        ev.location.toLowerCase().includes(q.toLowerCase());

      const matchesCategory =
        category === "all" ? true : ev.category === category;

      const eventDate = new Date(ev.date);
      let matchesWhen = true;

      if (when === "upcoming") matchesWhen = eventDate >= today;
      else if (when === "past") matchesWhen = eventDate < today;

      return matchesSearch && matchesCategory && matchesWhen;
    });
  }, [events, q, category, when]);

  const handleSubscribeClick = (ev) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (isSubscribed(ev)) unsubscribe(ev);
    else subscribe(ev);
  };

  return (
    <main className="container">
      <FilterBar
        q={q}
        setQ={setQ}
        category={category}
        setCategory={setCategory}
        when={when}
        setWhen={setWhen}
      />

      {loading ? (
        <p>Carregando eventos...</p>
      ) : (
        <EventList
          events={filteredEvents}
          onSubscribeClick={handleSubscribeClick}
          isSubscribed={isSubscribed}
        />
      )}
    </main>
  );
};

export default Home;
