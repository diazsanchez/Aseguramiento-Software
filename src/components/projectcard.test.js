import { render, screen } from '@testing-library/react';
import ProjectCard from './projectcard';

test('muestra título y descripción del proyecto', () => {
  const project = { title: 'Mi Proyecto', description: 'Descripción corta', tech: [], demo: '', repo: ''};
  render(<ProjectCard project={project} />);
  
  expect(screen.getByText(/Mi Proyecto/i)).toBeInTheDocument();
  expect(screen.getByText(/Descripción corta/i)).toBeInTheDocument();
});
