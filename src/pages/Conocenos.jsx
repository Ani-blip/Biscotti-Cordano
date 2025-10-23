import React from 'react';
import { Link } from 'react-router-dom';
import "../css/conocenos.css";

export default function Conocenos() {
  return (
    <div className="Principal">

      <main style={{ paddingTop: '100px' }}>
        {/* Información personal */}
        <section className="sobre-mi container d-flex flex-column flex-md-row align-items-center gap-4 my-5">
          <div className="sobre-mi-img">
            <img
              src="img/WhatsApp Image 2025-09-01 at 20.55.46.jpeg"
              alt="María José Cordano"
              className="img-fluid rounded"
            />
          </div>

          <div className="sobre-mi-texto">
            <h4>Información</h4>
            <h2>Sobre Mí</h2>
            <p>
              Soy <strong>María José</strong>, fundadora de <strong>Biscotti Cordano</strong>. Estudié Nutrición y Dietética en la Universidad Viña del Mar; sin embargo, años después encontré mi verdadera pasión y vocación: la Repostería.
              Siempre me gustó cocinar, sobre todo dulces, y entré en el rubro de las galletas decoradas donde se juntan mis dos mayores pasiones, la Repostería y el Arte.
              En 2022 creé mi página y mi marca Biscotti Cordano donde, hasta el día de hoy, me dedico a plasmar todo tipo de momentos en una galleta decorada realizada 100% a mano.
            </p>
          </div>
        </section>

        {/* Developers */}
        <section className="profile-section py-5 bg-light">
          <div className="container">
            <h2 className="profile-section__title mb-4">Desarrolladores</h2>
            <div className="row">
              <div className="col-md-6 mb-4">
                <div className="profile-card d-flex gap-3 align-items-center p-3 shadow-sm">
                  <img
                    src="img/Copilot_20250906_204705.png"
                    alt="Anais Garcia Rebolledo"
                    className="profile-card__img rounded"
                    style={{ width: 120, height: 120, objectFit: 'cover' }}
                  />
                  <div className="profile-card__info">
                    <h4 className="profile-card__name mb-1">Anais Garcia Rebolledo</h4>
                    <p className="profile-card__bio mb-0">Soy Anais Garcia Rebolledo estudiante de 
                      Analista Programador.</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-4">
                <div className="profile-card d-flex gap-3 align-items-center p-3 shadow-sm">
                  <img
                    src="img/Copilot_20250906_204705.png"
                    alt="Giovanni Cordano Zamora"
                    className="profile-card__img rounded"
                    style={{ width: 120, height: 120, objectFit: 'cover' }}
                  />
                  <div className="profile-card__info">
                    <h4 className="profile-card__name mb-1">Giovanni Cordano Zamora</h4>
                    <p className="profile-card__bio mb-0">Soy Giovanni Cordano Zamora estudiante de 
                      Analista Programador.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
