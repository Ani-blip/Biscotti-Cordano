import React, { useState } from "react";
import "../css/micuenta.css";

// 🧩 Importamos los íconos desde react-icons
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaQuestionCircle } from "react-icons/fa";

function MiCuenta() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email)
      newErrors.email = "El correo electrónico es obligatorio.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "El formato del correo no es válido.";

    if (!formData.password)
      newErrors.password = "La contraseña es obligatoria.";
    else if (formData.password.length < 6)
      newErrors.password = "Debe tener al menos 6 caracteres.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Inicio de sesión exitoso ✅");
    }
  };

  return (
    <main className="micuenta mt-5 pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="row">
              {/* LOGIN */}
              <div className="col-md-6">
                <form className="auth-form active" onSubmit={handleSubmit}>
                  <div className="text-center mb-4">
                    <h3>INGRESA A TU CUENTA</h3>
                    <p className="info-text">
                      Si tienes una cuenta, inicia sesión con tu dirección de
                      correo electrónico.
                    </p>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Correo electrónico <span className="required">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <FaEnvelope />
                      </span>
                      <input
                        type="email"
                        className={`form-control ${
                          errors.email ? "is-invalid" : ""
                        }`}
                        id="email"
                        placeholder="correo@ejemplo.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.email && (
                      <div className="invalid-feedback d-block">
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Contraseña <span className="required">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <FaLock />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        className={`form-control ${
                          errors.password ? "is-invalid" : ""
                        }`}
                        id="password"
                        placeholder="Ingresa tu contraseña"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <span
                        className="input-group-text password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ cursor: "pointer" }}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </span>
                    </div>
                    {errors.password && (
                      <div className="invalid-feedback d-block">
                        {errors.password}
                      </div>
                    )}
                  </div>

                  <div className="mb-3 d-flex justify-content-between align-items-center">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="remember"
                        checked={formData.remember}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="remember">
                        Recordarme
                      </label>
                    </div>
                    <a
                      href="#"
                      data-bs-toggle="tooltip"
                      title="Al seleccionar esta opción, tu sesión permanecerá activa en este dispositivo"
                    >
                      <FaQuestionCircle /> ¿Qué es esto?
                    </a>
                  </div>

                  <button type="submit" className="btn btn-pink mb-3 w-100">
                    Iniciar sesión
                  </button>

                  <div className="text-center mb-3">
                    <a href="#" className="text-decoration-none">
                      ¿Olvidó su contraseña?
                    </a>
                  </div>

                  <div className="text-center">
                    <p className="info-text">
                      <span className="required">*</span> Campos obligatorios
                    </p>
                  </div>
                </form>
              </div>

              {/* REGISTRO */}
              <div className="col-md-6">
                <div className="text-center mb-4">
                  <h3>REGISTRARSE</h3>
                  <p className="info-text">
                    Crear una cuenta tiene muchos beneficios: Pago más rápido,
                    guardar más de una dirección, seguimiento de pedidos y mucho
                    más.
                  </p>
                </div>
                <div className="d-flex justify-content-center">
                  <a href="/Registrarse" className="btn btn-primary w-75">
                    Crear una cuenta
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MiCuenta;
