// src/components/Footer.test.js
import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

test("muestra el texto de copyright", () => {
  render(<Footer />);
  expect(
    screen.getByText(/© 2025 Stephanie — Aseguramiento de Software/i)
  ).toBeInTheDocument();
});
