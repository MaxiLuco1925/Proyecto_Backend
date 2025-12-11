// src/pages/ReservaPagina.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ListaReservas from '../components/ListaReservas';
import FormReserva from '../components/FormReserva';
import '../App.css';

const ReservaPagina = () => {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [reservaEditando, setReservaEditando] = useState(null);
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const cliente = localStorage.getItem('cliente');
    if (!cliente) {
      navigate('/login');
      return;
    }
    cargarReservas();
  }, [navigate]);

  const cargarReservas = async () => {
    setCargando(true);
    try {
      const response = await fetch('http://localhost:8000/api/reservas/');
      if (response.ok) {
        const data = await response.json();
        setReservas(data);
      } else {
        setError('Error al cargar reservas');
      }
    } catch (err) {
      setError('Error de conexión');
    }
    setCargando(false);
  };

  const handleEditar = (reserva) => {
    setReservaEditando(reserva);
    setMostrarFormulario(true);
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar esta reserva?")) {
      try {
        const response = await fetch(`http://localhost:8000/api/reservas/${id}/`, {
          method: 'DELETE',
        });
        if (response.ok) {
          cargarReservas();
        } else {
          alert("No se pudo eliminar la reserva");
        }
      } catch (err) {
        alert("Error de conexión");
      }
    }
  };

  const handleGuardar = async (datosReserva) => {
    const cliente = JSON.parse(localStorage.getItem('cliente'));
    const payload = { ...datosReserva, cliente: cliente.id };

    try {
      let url = 'http://localhost:8000/api/reservas/';
      let method = 'POST';

      if (reservaEditando) {
        url += `${reservaEditando.id}/`;
        method = 'PUT';
      }

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setMostrarFormulario(false);
        setReservaEditando(null);
        cargarReservas();
      } else {
        const data = await response.json();
        alert(JSON.stringify(data.error) || 'Error al guardar');
      }
    } catch (err) {
      alert("Error de conexión");
    }
  };

  const handleCancelar = () => {
    setMostrarFormulario(false);
    setReservaEditando(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🍽️ Gestión de Reservas</h1>
          <p>Administra las reservas de mesas del restaurante</p>

          <div className="header-actions">
            <Link to="/" className="header-btn">
              ← Volver al Inicio
            </Link>

            {!mostrarFormulario && (
              <button
                className="header-btn"
                onClick={() => setMostrarFormulario(true)}
                style={{ background: '#e6414a' }}
              >
                ➕ Nueva Reserva
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        {error && <p className="error-message">{error}</p>}

        {mostrarFormulario ? (
          <div className="form-section">
            <h2>{reservaEditando ? '✏️ Editar Reserva' : '📝 Nueva Reserva'}</h2>
            <FormReserva
              reserva={reservaEditando}
              onGuardar={handleGuardar}
              onCancelar={handleCancelar}
            />
          </div>
        ) : (
          <div className="reservas-section">
            <div className="section-header">
              <h2>📋 Reservas Activas</h2>
              <div className="stats">
                <span className="stat-card">
                  <strong>{reservas.length}</strong>
                  <small>Total</small>
                </span>
                <span className="stat-card">
                  <strong>{reservas.filter(r => r.estado === 'RESERVADO').length}</strong>
                  <small>Activas</small>
                </span>
              </div>
            </div>

            {cargando ? (
              <div className="cargando">
                <p>Cargando reservas...</p>
              </div>
            ) : reservas.length === 0 ? (
              <div className="sin-reservas">
                <h3>No hay reservas registradas</h3>
                <p>Crea tu primera reserva usando el botón "Nueva Reserva"</p>
                <button
                  className="btn-primario"
                  onClick={() => setMostrarFormulario(true)}
                >
                  Crear Primera Reserva
                </button>
              </div>
            ) : (
              <ListaReservas
                reservas={reservas}
                onEditar={handleEditar}
                onEliminar={handleEliminar}
              />
            )}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Sistema de Gestión de Reservas</p>
      </footer>
    </div>
  );
};

export default ReservaPagina;