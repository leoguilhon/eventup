// src/__tests__/Team.test.jsx
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Team from "../pages/Team";

const mockTeam = [
  {
    id: 1,
    name: "Maria Souza",
    role: "Curadora de Eventos",
    company: "EventUP",
    city: "São Paulo",
    email: "maria@example.com",
    avatar: "",
  },
];

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockTeam),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Página Nossa Equipe", () => {
  test("renderiza título e um membro da equipe", async () => {
    render(<Team />);

    // Título estático
    const titulo = screen.getByText("Nossa Equipe");
    expect(titulo).toBeInTheDocument();

    // Enquanto carrega
    expect(screen.getByText(/Carregando equipe/i)).toBeInTheDocument();

    // Depois do fetch, deve aparecer o nome do membro
    const membro = await screen.findByText("Maria Souza");
    expect(membro).toBeInTheDocument();
  });
});
