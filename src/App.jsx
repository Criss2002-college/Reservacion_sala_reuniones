import React, { useState, useEffect } from 'react';
import FormularioReserva from './components/formularioReserva';
import Reservaciones from './components/reservaciones';
import ListaFiltro from './components/listafiltro'
import './App.css';

function App() {
  const [reservas, setReservas] = useState([]);
  const [filtroSala, setFiltroSala] = useState('');
  const [filtroFecha, setFiltroFecha] = useState('');
  const [cargaInicial, setCargaInicial] = useState(true);

  //carga de reservaciones desde localStorage
  useEffect(() => {
    const reservasGuardadas = localStorage.getItem('reservas');
    
    if (reservasGuardadas) {
      const reservasParseadas = JSON.parse(reservasGuardadas);
      setReservas(reservasParseadas);
    } else {
      console.log('No hay reservas guardadas, comenzando vacío');
      setReservas([]);
    }
    setCargaInicial(false);
  }, []);

  // guardar en local storage
  useEffect(() => {
    if (!cargaInicial) {
      localStorage.setItem('reservas', JSON.stringify(reservas));
    }
  }, [reservas, cargaInicial]);

  const agregarReserva = (nuevaReserva) => {
    const reservaConId = { ...nuevaReserva, id: Date.now() };
    setReservas([...reservas, reservaConId]);
  };

  const eliminarReserva = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reservación?')) {
      const nuevasReservas = reservas.filter(reserva => reserva.id !== id);
      setReservas(nuevasReservas);
    }
  };

  const limpiarTodasReservas = () => {
    if (window.confirm('¿Eliminar  las reservas?')) {
      setReservas([]);
      localStorage.removeItem('reservas');
    }
  };

  const reservasFiltradas = reservas.filter(reserva => {
    const cumpleSala = filtroSala === '' || reserva.sala === filtroSala;
    const cumpleFecha = filtroFecha === '' || reserva.fecha === filtroFecha;
    return cumpleSala && cumpleFecha;
  });

   return (
    <div className="app">
      <h1>Reservación de Salas UPANA</h1>
      
      <div className="contenedor">
        <div className="formulario-section">
          <h2>Nueva Reserva</h2>
          <FormularioReserva 
            reservas={reservas}
            onAgregarReserva={agregarReserva} 
          />
        </div>

        <div className="listas-section">
          <h2>Reservaciones Registradas</h2>
          <ListaFiltro 
            filtroSala={filtroSala}
            setFiltroSala={setFiltroSala}
            filtroFecha={filtroFecha}
            setFiltroFecha={setFiltroFecha}
          />
          <Reservaciones 
            reservas={reservasFiltradas} 
            onEliminarReserva={eliminarReserva}
          />
        </div>
      </div>
    </div>
  );
}

export default App;