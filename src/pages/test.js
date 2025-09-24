import React from 'react';

export default function Tests(){
  return (
    <section className="tests container">
      <h2>Pruebas y evidencias</h2>
      <p>En esta sección incluye: plan de pruebas (PDF), casos de prueba, matrices de trazabilidad, capturas de ejecución, reportes de cobertura y enlaces a repositorios con tests automatizados.</p>
      <ul>
        <li><a href="/assets/plan-pruebas.pdf" target="_blank" rel="noreferrer">Plan de pruebas (PDF)</a></li>
        <li><a href="/coverage/lcov-report/index.html" target="_blank" rel="noreferrer">Reporte de cobertura</a></li>
      </ul>
    </section>
  );
}
