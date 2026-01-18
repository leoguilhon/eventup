// src/__tests__/Navigation.test.jsx
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import App from "../App";

// Mock genérico de fetch para Home (/events.json) e Team (/team.json)
beforeEach(() => {
  global.fetch = vi.fn((url) =>
    Promise.resolve({
      json: () =>
        Promise.resolve(
          url.includes("team")
            ? [
                {
                  id: 1,
                  name: "Fulano da Silva",
                  role: "Curador de Eventos",
                  company: "EventUP",
                  city: "Rio de Janeiro",
                  email: "fulano@example.com",
                  avatar: "",
                },
              ]
            : [] // eventos não são foco desse teste
        ),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Navegação entre páginas pelo Header", () => {
  test("navega de Eventos para Nossa Equipe ao clicar no link", async () => {
    render(<App />);

    // Garante que estamos vendo o Header com link Eventos
    expect(screen.getByText("Eventos")).toBeInTheDocument();

    // Clica no link "Nossa Equipe"
    fireEvent.click(screen.getByText("Nossa Equipe"));

    // Confirma que a página Nossa Equipe foi carregada (heading da página)
    const headingEquipe = await screen.findByRole("heading", {
      name: /Nossa Equipe/i,
    });
    expect(headingEquipe).toBeInTheDocument();
  });
});
