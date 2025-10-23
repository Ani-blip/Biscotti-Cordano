import React from 'react';
import { Link } from 'react-router-dom';
import '../css/despacho.css';

export default function Despacho() {
  return (
    <div className="Principal">
      <div className="top-bar d-flex justify-content-end align-items-center px-3">
        <a href="/Carrito" className="btn btn-top">
          <i className="fas fa-shopping-cart"></i> Carrito
        </a>
        <a href="/Mi_Cuenta" className="btn btn-top">
          <i className="fas fa-user-circle"></i> Cuenta
        </a>
      </div>

      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src="/img/logo1.png" alt="Biscotti" height="60" className="d-inline-block align-text-top me-2" />
            <i className="bi bi-house-heart-fill pet-icon"></i>Biscotti Cordano
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <a className="nav-link" href="/">Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/Productos">Productos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/Contacto">Contacto</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/Conocenos">Conocenos</a>
              </li>
              <li className="nav-item">
                <form className="d-flex" role="search">
                  <input className="form-control me-2" type="search" placeholder="Buscar" aria-label="Buscar" />
                  <button className="btn btn-outline-success" type="submit">Buscar</button>
                </form>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container my-5" style={{ marginTop: '80px' }}>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h3 className="card-title mb-4"><i className="fas fa-truck"></i> Información de Despacho y Retiro</h3>
                <h5 className="mb-2">Despacho</h5>
                <p>Las entregas se realizan en la siguiente dirección:</p>
                <ul>
                  <li>Plaza de Quilpué dentro del horario estimado</li>
                </ul>
                <h5 className="mt-4 mb-2">Retiro</h5>
                <p>Puedes retirar tu pedido en nuestra dirección:</p>
                <p className="mb-0"><strong>Calle Brasil 1327, Quilpué</strong></p>
                <p>Horario de retiro: Lunes a Viernes de 10:00 a 18:00 hrs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <h2 className="text-center">Ubicación de lugar de encuentro</h2>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="ratio ratio-16x9">
              <iframe
                title="Ubicación - Plaza Irarrazabal"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.123456789!2d-71.4449907!3d-33.0457624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689d94af7287267%3A0xcdace1c9da1405e7!2sPlaza%20Irarrazabal!5e0!3m2!1ses!2scl!4v1697400000000"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-warning text-dark py-5 mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-3 mb-3 text-center text-md-start">
              <img src="/img/logo1.png" alt="Logo" style={{ width: 120 }} />
            </div>
            <div className="col-md-3 mb-3">
              <h5>Conócenos</h5>
              <ul className="list-unstyled">
                <li><a href="/Despacho" className="text-dark text-decoration-none">Despacho</a></li>
                <li><a href="#" className="text-dark text-decoration-none">Términos y condiciones</a></li>
                <li><a href="#" className="text-dark text-decoration-none">Política de privacidad</a></li>
              </ul>
            </div>
            <div className="col-md-3 mb-3">
              <h5>Redes sociales</h5>
              <ul className="list-unstyled d-flex gap-3">
                <li>
                  <a href="https://www.instagram.com/biscotti.cordano/" className="text-dark text-decoration-none" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <i className="fab fa-instagram fa-lg"></i> Instagram
                  </a>
                </li>
                <li>
                  <a href="https://www.facebook.com/" className="text-dark text-decoration-none" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fab fa-facebook-f fa-lg"></i> Facebook
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-md-3 mb-3">
              <h5>Mi cuenta</h5>
              <ul className="list-unstyled">
                <li><a href="/Productos" className="text-dark text-decoration-none">Pedir</a></li>
                <li><a href="/Mi_Cuenta" className="text-dark text-decoration-none">Iniciar sesión</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="mb-0">Todos los derechos reservados - Biscotti Cordano</p>
          </div>
        </div>
      </footer>
    </div>
  );
}