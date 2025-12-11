import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import LoginPage from './pages/InicioSesionPagina';
import RegisterPage from './pages/RegistroPagina';
import ReservaPagina from './pages/ReservaPagina';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className='app-container'>
            <header className='app-header'>
              <h1>Restaurante el Punto de Guardado</h1>
              <p>Toda gran aventura necesita un punto de guardado</p>
              <div className="header-buttons">
                <Link to="/login" className="header-btn login-btn">
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="header-btn register-btn">
                  Registrarse
                </Link>
              </div>
            </header>

            <main className='main-content'>
              <div className="welcome-section">
                <h2>¡Bienvenido!</h2>
                <p>Utiliza los botones arriba para acceder al sistema</p>
              </div>
              <section className='Info'>
                <h2>Calidad en juegos y comida</h2>
                <ol className='lista'>
                  <li>Juegos para todas las edades</li>
                  <li>Comida deliciosa y variada</li>
                  <li>Ambiente acogedor y divertido</li>
                  <li>Eventos especiales y torneos</li>
                  <li>Ubicación conveniente</li>
                </ol>
              </section>
            </main>

            <footer className='app-footer'>
              <p>Sistema de reservas</p>
            </footer>
          </div>
        } />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reservas" element={<ReservaPagina />} />
      </Routes>
    </Router>
  );
}

export default App;