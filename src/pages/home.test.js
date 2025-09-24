import { render, screen } from '@testing-library/react';
import Home from './Home';

test('muestra tu presentación personal en la página de inicio', () => {
  render(<Home />);
  
  // Debe aparecer "Hola — soy Stephanie"
  expect(screen.getByText(/Hola — soy Stephanie/i)).toBeInTheDocument();

  // Y también el texto sobre Aseguramiento de Software
  expect(screen.getByText(/Aseguramiento de Software/i)).toBeInTheDocument();
});
