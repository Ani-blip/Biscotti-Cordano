import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer style={{ backgroundColor: '#ee5e80ff' }} className="text-dark py-5 mt-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-3 mb-3 text-center text-md-start">
                <img src="/img/logo1.png" alt="Logo" style={{ width: 120 }} />
              </div>
              <div className="col-md-3 mb-3">
                <h5>Conócenos</h5>
                <ul className="list-unstyled">
                  <li>
                    <Link to="/despacho" className="text-dark text-decoration-none">
                      Despacho
                    </Link>
                  </li>
                  <li>
                    <a href="#" className="text-dark text-decoration-none">
                      Términos y condiciones
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-dark text-decoration-none">
                      Política de privacidad
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-3 mb-3">
                <h5>Redes sociales</h5>
                <ul className="list-unstyled d-flex gap-3">
                  <li>
                    <a
                      href="https://www.instagram.com/biscotti.cordano/"
                      className="text-dark text-decoration-none"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                    >
                      <i className="fab fa-instagram fa-lg" /> Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.facebook.com/"
                      className="text-dark text-decoration-none"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                    >
                      <i className="fab fa-facebook-f fa-lg" /> Facebook
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-3 mb-3">
                <h5>Mi cuenta</h5>
                <ul className="list-unstyled">
                  <li>
                    <Link to="/productos" className="text-dark text-decoration-none">
                      Pedir
                    </Link>
                  </li>
                  <li>
                    <Link to="/mi-cuenta" className="text-dark text-decoration-none">
                      Iniciar sesión
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="text-center mt-4">
              <p className="mb-0">
                Todos los derechos reservados - Biscotti Cordano
              </p>
            </div>
          </div>
        </footer>
    );
}