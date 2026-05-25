import React from 'react';

function ListaFiltro({ filtroSala, setFiltroSala, filtroFecha, setFiltroFecha }) {
  const salas = ['', 'Sala A', 'Sala B', 'Sala C', 'Sala D'];

  return (
    <div className="filtros">
      <div className="filtro">
        <label>Filtrar por sala:</label>
        <select value={filtroSala} onChange={(e) => setFiltroSala(e.target.value)}>
          {salas.map(sala => (
            <option key={sala || 'todas'} value={sala}>
              {sala || 'Todas las salas'}
            </option>
          ))}
        </select>
      </div>

      <div className="filtro">
        <label>Filtrar por fecha:</label>
        <input 
          type="date" 
          value={filtroFecha} 
          onChange={(e) => setFiltroFecha(e.target.value)}
        />
        {filtroFecha && (
          <button className="btn-limpiar" onClick={() => setFiltroFecha('')}>
            ✖ Limpiar
          </button>
        )}
      </div>
    </div>
  );
}

export default ListaFiltro;