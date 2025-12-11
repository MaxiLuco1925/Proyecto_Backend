import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const RegisterPage = () => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [confirmarContrasena, setConfirmarContrasena] = useState('');

  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (contrasena !== confirmarContrasena) {
      setError('Las contraseñas no son iguales');
      return;
    }

    if (contrasena.length < 6) {
      setError('La contraseña es muy corta (mínimo 6)');
      return;
    }

    console.log("Enviando datos:", { nombre, telefono, correo });

    setCargando(true);

    try {
      const response = await fetch('http://localhost:8000/api/registrar/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: nombre,
          telefono: telefono,
          correo: correo,
          contrasena: contrasena
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Cuenta creada. Ahora puedes entrar.');
        navigate('/login');
      } else {
        setError(data.error || 'Algo salió mal en el registro');
        setCargando(false);
      }

    } catch (error) {
      console.log(error);
      setError('No se pudo conectar con el servidor');
      setCargando(false);
    }
  };

  return (
    <div className='app-container'>
      <header className='app-header'>
        <h1>Registrarse</h1>
        <p>Crea tu cuenta para hacer reservas</p>
        <Link to="/" className="header-btn" style={{ background: '#181818' }}>
          Volver
        </Link>
      </header>

      <main className='main-content'>
        <div className="auth-container">
          <form className="auth-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Nombre completo:</label>
              <input
                type="text"
                placeholder="Ej: Juan Pérez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Teléfono:</label>
              <input
                type="tel"
                placeholder="+56 9..."
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Correo:</label>
              <input
                type="email"
                placeholder="correo@ejemplo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Contraseña:</label>
              <input
                type="password"
                placeholder="Mínimo 6 caracteres"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Repetir contraseña:</label>
              <input
                type="password"
                placeholder="Repite la contraseña"
                value={confirmarContrasena}
                onChange={(e) => setConfirmarContrasena(e.target.value)}
                required
              />
            </div>

            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

            <button
              type="submit"
              className="auth-button"
              disabled={cargando}
            >
              {cargando ? 'Cargando...' : 'Crear Cuenta'}
            </button>

          </form>

          <div className="auth-links">
            <p>¿Ya tienes cuenta? <Link to="/login">Entra aquí</Link></p>
          </div>
        </div>
      </main>

      <footer className='app-footer'>
        <p>Sistema de reservas</p>
      </footer>
    </div>
  );
};

export default RegisterPage;