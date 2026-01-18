import { useAuth } from "../state/auth/AuthContext";

export default function Dashboard() {
  const { user, myEvents, unsubscribe } = useAuth();

  function openRoute(location) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      location
    )}`;
    window.open(url, "_blank");
  }

  return (
    <main className="container">
      <h1 style={{ margin: "16px 0" }}>Meus Eventos</h1>

      {myEvents.length === 0 ? (
        <p className="muted">Você ainda não está inscrito em nenhum evento.</p>
      ) : (
        <section role="list" className="event-list">
          {myEvents.map((e) => (
            <article key={String(e.id)} className="event-card" role="listitem">
              <div className="event-card__media">
                <img src={e.image} alt={e.title} loading="lazy" />
                <span className={`pill pill--${e.category}`}>{e.category}</span>
              </div>

              <div className="event-card__body">
                <div className="event-card__date">
                  {new Date(e.date).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "short",
                  })}{" "}
                  · {e.time}
                </div>

                <h3 className="event-card__title">{e.title}</h3>
                <p className="event-card__desc">{e.description}</p>

                <div className="event-card__meta">
                  <span className="event-card__location">{e.location}</span>

                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      className="btn"
                      type="button"
                      onClick={() => openRoute(e.location)}
                    >
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        style={{ marginRight: 6 }}
                      >
                        <path
                          d="M12 2C8.962 2 6.5 4.462 6.5 7.5C6.5 11.25 12 18 12 18C12 18 17.5 11.25 17.5 7.5C17.5 4.462 15.038 2 12 2ZM12 9.5C10.895 9.5 10 8.605 10 7.5C10 6.395 10.895 5.5 12 5.5C13.105 5.5 14 6.395 14 7.5C14 8.605 13.105 9.5 12 9.5Z"
                          fill="currentColor"
                        />
                        <path
                          d="M5 20C5 18.343 8.134 17 12 17C15.866 17 19 18.343 19 20H17.5C17.5 19.172 15.143 18.5 12 18.5C8.857 18.5 6.5 19.172 6.5 20H5Z"
                          fill="currentColor"
                        />
                      </svg>
                      Ver rota
                    </button>

                    <button
                      className="btn btn--danger"
                      type="button"
                      onClick={() => unsubscribe(e)}
                    >
                      Remover inscrição
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
