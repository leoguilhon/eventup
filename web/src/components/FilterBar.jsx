import React from "react";

export default function FilterBar({
  q,
  setQ,
  category,
  setCategory,
  when,
  setWhen,
}) {
  return (
    <section className="filterbar">
      <div className="filterbar__row">
        <input
          className="input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por título ou local..."
          aria-label="Buscar eventos"
        />

        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Categoria"
        >
          <option value="all">Todas as categorias</option>
          <option value="musica">Música</option>
          <option value="bem-estar">Bem-estar</option>
          <option value="gastronomia">Gastronomia</option>
          <option value="literatura">Literatura</option>
          <option value="cursos">Cursos</option>
        </select>

        <select
          className="select"
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          aria-label="Quando"
        >
          <option value="upcoming">Próximos</option>
          <option value="all">Todos</option>
          <option value="past">Passados</option>
        </select>
      </div>
    </section>
  );
}
