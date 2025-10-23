import React, { useState } from "react";
import "../css/contacto.css";

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Validación de campos
  const validate = () => {
    const newErrors = {};

    if (!form.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!form.email.trim()) {
      newErrors.email = "El correo es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "El correo no es válido.";
    }
    if (!form.mensaje.trim()) newErrors.mensaje = "El mensaje es obligatorio.";

    return newErrors;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));

    // Limpiar error al escribir
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setSuccessMsg("Enviando mensaje...");

      setTimeout(() => {
        setSuccessMsg("✅ ¡Mensaje enviado! Te responderemos pronto.");
        console.log("Formulario enviado:", form);

        // Limpiar formulario
        setForm({
          nombre: "",
          email: "",
          telefono: "",
          asunto: "",
          mensaje: "",
        });
        setErrors({});
      }, 1000);
    } else {
      setErrors(validationErrors);
      setSuccessMsg("");
    }
  };

  return (
    <div className="Principal d-flex justify-content-center align-items-center bg-light" style={{ minHeight: "100vh" }}>
      <main className="w-100" style={{ maxWidth: "900px", paddingTop: "80px" }}>
        <div className="container text-center mb-5">
          <h1 className="display-5 fw-bold text-pink">Contáctanos</h1>
          <p className="lead">Estamos aquí para ayudarte. Escríbenos y te responderemos pronto.</p>
        </div>

        <div className="card shadow-lg border-0">
          <div className="card-body p-4 p-md-5">
            <h2 className="text-center mb-4">Envía tu consulta</h2>

            <form onSubmit={handleSubmit} noValidate>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="nombre" className="form-label fw-semibold">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
                    id="nombre"
                    placeholder="Tu nombre completo"
                    value={form.nombre}
                    onChange={handleChange}
                  />
                  {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email *
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    id="email"
                    placeholder="rositalapulenta@ejemplo.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="telefono" className="form-label fw-semibold">
                  Teléfono (opcional)
                </label>
                <input
                  type="tel"
                  className="form-control"
                  id="telefono"
                  placeholder="+56 9 1234 5678"
                  value={form.telefono}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="asunto" className="form-label fw-semibold">
                  Asunto
                </label>
                <select
                  className="form-select"
                  id="asunto"
                  value={form.asunto}
                  onChange={handleChange}
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="consulta">Consulta general</option>
                  <option value="pedido">Información de pedido</option>
                  <option value="producto">Información de producto</option>
                  <option value="problema">Problema con mi pedido</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="mensaje" className="form-label fw-semibold">
                  Mensaje *
                </label>
                <textarea
                  className={`form-control ${errors.mensaje ? "is-invalid" : ""}`}
                  id="mensaje"
                  rows="5"
                  placeholder="Describe tu consulta en detalle..."
                  value={form.mensaje}
                  onChange={handleChange}
                />
                {errors.mensaje && <div className="invalid-feedback">{errors.mensaje}</div>}
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary btn-lg">
                  <i className="fas fa-paper-plane me-2" /> Enviar mensaje
                </button>
              </div>

              {successMsg && (
                <div className="alert alert-success text-center mt-4">{successMsg}</div>
              )}
            </form>
          </div>
        </div>

        {/* Información de contacto adicional */}
        <div className="row mt-5 text-center">
          <div className="col-md-4 mb-4">
            <div className="p-4 bg-white shadow-sm rounded-3">
              <i className="fas fa-map-marker-alt fa-2x text-pink mb-3" />
              <h5>Dirección</h5>
              <p>Brasil<br />Retiro, Quilpué</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 bg-white shadow-sm rounded-3">
              <i className="fas fa-phone fa-2x text-pink mb-3" />
              <h5>Teléfono</h5>
              <p>+56 2 2345 6789<br />Lunes a Viernes 9:00-18:00</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 bg-white shadow-sm rounded-3">
              <i className="fas fa-envelope fa-2x text-pink mb-3" />
              <h5>Email</h5>
              <p>info@biscotticordano.cl<br />consultas@biscotticordano.cl</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
