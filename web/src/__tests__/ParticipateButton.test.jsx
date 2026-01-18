// src/__tests__/ParticipateButton.test.jsx
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import EventCard from "../components/EventCard";

describe('Botão "Quero participar" no EventCard', () => {
  test("abre o Google Maps com o destino correto ao clicar", () => {
    const mockLocation = "Copacabana, Rio de Janeiro";

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => {});

    render(
      <EventCard
        title="Evento Teste"
        date="2025-12-31T20:00:00"
        time="20h"
        location={mockLocation}
        image="https://via.placeholder.com/400x250"
        description="Descrição teste"
        category="oficina"
      />
    );

    const botao = screen.getByText("Quero participar");
    fireEvent.click(botao);

    expect(openSpy).toHaveBeenCalledTimes(1);

    const urlChamada = openSpy.mock.calls[0][0];
    const alvoJanela = openSpy.mock.calls[0][1];

    // Verifica se a URL contém o destino codificado
    expect(urlChamada).toContain(encodeURIComponent(mockLocation));
    expect(urlChamada).toContain(
      "https://www.google.com/maps/dir/?api=1&destination="
    );

    // Verifica se abre em nova aba
    expect(alvoJanela).toBe("_blank");

    openSpy.mockRestore();
  });
});
