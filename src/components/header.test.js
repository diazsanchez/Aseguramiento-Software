// src/components/Header.test.js
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom"; // necesario para rutas
import Header from "./header";

describe("Header component", () => {
  test("renders header correctly", () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );

    // Cambia esto según el texto que tengas en tu Header
    expect(screen.getByText(/Mi App/i)).toBeInTheDocument();
  });

  test("contains navigation links", () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );

    // Ejemplo de links en Header
    expect(screen.getByRole("link", { name: /Inicio/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Acerca/i })).toBeInTheDocument();
  });
});
