import React from 'react';

function Reservaciones({ reservas, onEliminarReserva }) {
  if (reservas.length === 0) {
    return <p className="sin-reservas">No hay reservaciones para mostrar</p>;
  }

  return (
    <div className="lista-reservas">
      {reservas.map(reserva => (
        <div key={reserva.id} className="reserva-card">
          <div className="reserva-info">
            <h3>{reserva.solicitante}</h3>
            <p><strong>Sala:</strong> {reserva.sala}</p>
            <p><strong>Fecha:</strong> {reserva.fecha}</p>
            <p><strong>Horario:</strong> {reserva.horaInicio} - {reserva.horaFin}</p>
          </div>
          <button 
            className="btn-eliminar"
            onClick={() => onEliminarReserva(reserva.id)}
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

export default Reservaciones;