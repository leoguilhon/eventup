// src/pages/Team.jsx
import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/team.json")
      .then((res) => res.json())
      .then((dados) => {
        setTeam(dados);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar equipe:", err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <main className="container">
        <h1 style={{ margin: "16px 0" }}>Nossa Equipe</h1>

        <p style={{ marginBottom: "16px", color: "var(--muted)" }}>
          Nossa equipe é formada por pessoas que colaboram diretamente para a
          construção e curadoria dos eventos exibidos na plataforma.
        </p>

        {loading ? (
          <p>Carregando equipe...</p>
        ) : (
          <section className="event-list">
            {team.map((member) => (
              <article key={member.id} className="event-card team-card">
                <div className="event-card__media team-card__media">
                  {member.avatar && (
                    <img src={member.avatar} alt={member.name} loading="lazy" />
                  )}
                </div>

                <div className="event-card__body">
                  <p className="event-card__date">
                    {member.role || "Colaborador"}
                  </p>

                  <h2 className="event-card__title">{member.name}</h2>

                  <p className="event-card__desc">
                    {member.company || "Equipe EventUP"}
                  </p>

                  <div className="event-card__meta">
                    <span className="event-card__location">
                      {member.city || "Local não informado"}
                    </span>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {member.email}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
};

export default Team;
