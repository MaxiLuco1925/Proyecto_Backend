import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';


const LoginPage = () => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');

  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    console.log(`Intentando iniciar sesión con: ${correo} / ${contrasena.length} caracteres`);

    setCargando(true);

    try {
      const response = await fetch('http://localhost:8000/api/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          correo: correo,
          contrasena: contrasena
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('cliente', JSON.stringify(data));
        localStorage.setItem('isAuthenticated', 'true');

        navigate('/reservas');
      } else {
        setError(data.error || 'Correo o contraseña incorrectos');
      }
    } catch (err) {
      setError('Error de conexión. ¿Está el servidor activo?');
      console.error('Fallo en la conexión:', err);
    }

    setCargando(false);
  };

  return (
    <div className='app-container'>
      <header className='app-header'>
        <h1>Iniciar Sesión</h1>
        <p>Accede a tu cuenta para gestionar reservas</p>
        <Link to="/" className="header-btn" style={{ background: '#181818' }}>
          ← Volver a Inicio
        </Link>
      </header>

      <main className='main-content'>
        <div className="auth-container">
          <form className="auth-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Correo electrónico:</label>
              <input
                type="email"
                name="correo"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Contraseña:</label>
              <input
                type="password"
                name="contrasena"
                placeholder="••••••••"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="auth-button"
              disabled={cargando}
            >
              {cargando ? 'Accediendo...' : 'Entrar'}
            </button>
          </form>

          <div className="auth-links">
            <p>¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link></p>
          </div>
        </div>
      </main>

      <footer className='app-footer'>
        <p>Sistema de reservas</p>
      </footer>
    </div>
  );
};

export default LoginPage;