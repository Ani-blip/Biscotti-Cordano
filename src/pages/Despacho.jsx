import React from 'react';
import '../css/despacho.css';

export default function Despacho() {
  return (
    <div className="despacho-page">
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h3 className="card-title mb-4">
                  <i className="fas fa-truck"></i> Información de Despacho y Retiro
                </h3>

                <h5 className="mb-2">Despacho</h5>
                <p>Las entregas se realizan en la siguiente dirección:</p>
                <ul>
                  <li>Plaza de Quilpué dentro del horario estimado</li>
                </ul>

                <h5 className="mt-4 mb-2">Retiro</h5>
                <p>Puedes retirar tu pedido en nuestra dirección:</p>
                <p className="mb-0">
                  <strong>Calle Brasil, Quilpué</strong>
                </p>
                <p>Horario de retiro: Lunes a Viernes de 10:00 a 18:00 hrs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mapa */}
      <div className="container mt-5">
        <h2 className="text-center">Ubicación de lugar de encuentro</h2>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="ratio ratio-16x9">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.123456789!2d-71.4449907!3d-33.0457624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689d94af7287267%3A0xcdace1c9da1405e7!2sPlaza%20Irarrazabal!5e0!3m2!1ses!2scl!4v1697400000000"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div> 
  );
}
