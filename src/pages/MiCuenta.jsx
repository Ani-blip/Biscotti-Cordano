import React, { useState } from "react";
import "../css/micuenta.css";

// URL para el servicio de Autenticación (Puerto 8081)
const LOGIN_API_URL = "http://localhost:8081/api/v1/auth/login";

function MiCuenta() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [id]: type === "checkbox" ? checked : value,
        });
        // Limpiar errores al escribir
        setErrors({});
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validate()) return;

        setLoading(true);
        setErrors({});

        try {
            const response = await fetch(LOGIN_API_URL, { 
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: formData.email,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                const userRole = data.role?.toUpperCase() || 'USER'; 
                
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify({
                    id: data.id,
                    username: data.username,
                    firstname: data.firstname,
                    lastname: data.lastname,
                    role: userRole
                }));

                alert("Inicio de sesión exitoso");
                
                if (userRole.includes("ADMIN")) { 
                    window.location.href = "/admin";
                } else {
                    window.location.href = "/";
                }
            } else {
                setErrors({ 
                    general: data.error || "Credenciales inválidas. Por favor, verifica tu correo y contraseña." 
                });
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            setErrors({ 
                general: "Error de conexión. Por favor, intenta nuevamente y verifica que el servidor de Auth (8081) esté funcionando." 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mi_cuenta">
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

                                    {errors.general && (
                                        <div className="alert alert-danger" role="alert">
                                            {errors.general}
                                        </div>
                                    )}

                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">
                                            Correo electrónico <span className="required">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text">
                                                ✉️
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
                                                disabled={loading}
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
                                                🔒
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
                                                disabled={loading}
                                            />
                                            {/* 💡 CORRECCIÓN: SOLO EL OJO */}
                                            <span
                                                className="input-group-text password-toggle"
                                                onClick={() => setShowPassword(!showPassword)}
                                                style={{ cursor: "pointer" }}
                                            >
                                                {/* Contenido vacío para que solo se vea el ícono de fondo */}
                                                {/* 1. Este span contiene el ícono de ojo estilizado vía CSS */}
                                                &nbsp; 
                                            </span>
                                            {/* 2. Eliminamos el span adicional que decía Mostrar/Ocultar para evitar el texto */}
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
                                                disabled={loading}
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
                                            ❓ ¿Qué es esto?
                                        </a>
                                    </div>

                                    <button 
                                        type="submit" 
                                        className="btn btn-primary mb-3 w-100"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                Iniciando sesión...
                                            </>
                                        ) : (
                                            "Iniciar sesión"
                                        )}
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