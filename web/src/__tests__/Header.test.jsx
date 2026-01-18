// src/__tests__/Header.test.jsx
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Header from "../components/Header";

describe("Header (menu de navegação)", () => {
  test("renderiza título e links de navegação", () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );

    // Título
    expect(screen.getByText("EventUP")).toBeInTheDocument();

    // Links
    expect(screen.getByText("Eventos")).toBeInTheDocument();
    expect(screen.getByText("Nossa Equipe")).toBeInTheDocument();
  });
});
