// src/__tests__/Events.test.jsx
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Home from "../pages/Home";

const mockEvents = [
  {
    id: 1,
    title: "Oficina de Vídeo para Redes Sociais",
    date: "2025-12-31T19:00:00",
    time: "19h",
    location: "Centro, Rio de Janeiro",
    image: "https://via.placeholder.com/400x250",
    description:
      "Aprenda técnicas práticas para produzir vídeos para redes sociais.",
    category: "oficina",
  },
];

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockEvents),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Exibição de eventos (Home)", () => {
  test("renderiza um evento vindo do fetch", async () => {
    render(<Home />);

    // Enquanto carrega
    expect(screen.getByText(/Carregando eventos/i)).toBeInTheDocument();

    // Depois que o fetch resolve, deve aparecer o título do evento
    const evento = await screen.findByText(
      /Oficina de Vídeo para Redes Sociais/i
    );
    expect(evento).toBeInTheDocument();
  });
});
