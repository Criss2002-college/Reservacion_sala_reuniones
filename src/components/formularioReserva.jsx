import React, { useState } from 'react';

function FormularioReserva({ reservas, onAgregarReserva }) {
  const [formData, setFormData] = useState({
    solicitante: '',
    sala: '',
    fecha: '',
    horaInicio: '',
    horaFin: ''
  });

  const [errores, setErrores] = useState({});

  const salas = ['Sala A', 'Sala B', 'Sala C', 'Sala D'];

  // Verificar si hay conflicto de horario
  const verificarConflicto = (sala, fecha, horaInicio, horaFin) => {
    return reservas.some(reserva => {
      if (reserva.sala !== sala || reserva.fecha !== fecha) return false;
      
      const inicioExistente = reserva.horaInicio;
      const finExistente = reserva.horaFin;
      
      return (horaInicio < finExistente && horaFin > inicioExistente);
    });
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Limpiar error del campo cuando se modifica
    if (errores[name]) {
      setErrores({ ...errores, [name]: '' });
    }
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones
    const nuevosErrores = {};
    
    if (!formData.solicitante.trim()) {
      nuevosErrores.solicitante = 'El nombre es obligatorio';
    }
    if (!formData.sala) {
      nuevosErrores.sala = 'Debes seleccionar una sala';
    }
    if (!formData.fecha) {
      nuevosErrores.fecha = 'Debes seleccionar una fecha';
    }
    if (!formData.horaInicio) {
      nuevosErrores.horaInicio = 'Debes seleccionar hora de inicio';
    }
    if (!formData.horaFin) {
      nuevosErrores.horaFin = 'Debes seleccionar hora de fin';
    }
    
    if (formData.horaInicio && formData.horaFin && formData.horaInicio >= formData.horaFin) {
      nuevosErrores.horaFin = 'La hora de fin debe ser mayor a la hora de inicio';
    }
    
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }
    
    // Verificar conflicto de horario
    if (verificarConflicto(formData.sala, formData.fecha, formData.horaInicio, formData.horaFin)) {
      alert('Conflicto de horario: Ya existe una reservación en esta sala a esa hora');
      return;
    }
    
    // Agregar reserva
    onAgregarReserva(formData);
    
    // Limpiar formulario
    setFormData({
      solicitante: '',
      sala: '',
      fecha: '',
      horaInicio: '',
      horaFin: ''
    });
    
    alert('Reservación creada exitosamente');
  };

  return (
    <form className="formulario" onSubmit={manejarSubmit}>
      <div className="campo">
        <label>Nombre del solicitante:</label>
        <input
          type="text"
          name="solicitante"
          value={formData.solicitante}
          onChange={manejarCambio}
          placeholder="Ingrese nombre"
        />
        {errores.solicitante && <span className="error">{errores.solicitante}</span>}
      </div>

      <div className="campo">
        <label>Sala:</label>
        <select name="sala" value={formData.sala} onChange={manejarCambio}>
          <option value="">Selecciona una sala</option>
          {salas.map(sala => (
            <option key={sala} value={sala}>{sala}</option>
          ))}
        </select>
        {errores.sala && <span className="error">{errores.sala}</span>}
      </div>

      <div className="campo">
        <label>Fecha:</label>
        <input
          type="date"
          name="fecha"
          value={formData.fecha}
          onChange={manejarCambio}
        />
        {errores.fecha && <span className="error">{errores.fecha}</span>}
      </div>

      <div className="campo">
        <label>Hora de inicio:</label>
        <input
          type="time"
          name="horaInicio"
          value={formData.horaInicio}
          onChange={manejarCambio}
        />
        {errores.horaInicio && <span className="error">{errores.horaInicio}</span>}
      </div>

      <div className="campo">
        <label>Hora de finalización:</label>
        <input
          type="time"
          name="horaFin"
          value={formData.horaFin}
          onChange={manejarCambio}
        />
        {errores.horaFin && <span className="error">{errores.horaFin}</span>}
      </div>

      <button type="submit" className="btn-guardar">Reservar Sala</button>
    </form>
  );
}

export default FormularioReserva;