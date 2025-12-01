import { useState } from 'react';
import '../css/registrarse.css';

// Constante para el servicio de Autenticación (Puerto 8081)
const AUTH_API_URL = "http://localhost:8081/api/v1/auth/register";

export default function Registrarse() {
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        birthDate: '',
        rut: '',
        gender: '',
        email: '',
        password: '',
        confirmPassword: '',
        rememberMe: true,
        country: 'Chile'
    });
    
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [pwStrength, setPwStrength] = useState({ 
        text: 'Sin contraseña', 
        pct: 0, 
        color: '#e9ecef' 
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
        setErrors(err => ({ ...err, [name]: '' }));
        if (name === 'password') computeStrength(value);
    };

    const computeStrength = (password) => {
        let s = { text: 'Sin contraseña', pct: 0, color: '#e9ecef' };
        if (!password) s = { text: 'Sin contraseña', pct: 0, color: '#e9ecef' };
        else if (password.length < 8) s = { text: 'Muy débil', pct: 25, color: '#dc3545' };
        else if (password.length < 10) s = { text: 'Débil', pct: 50, color: '#fd7e14' };
        else if (password.length < 12) s = { text: 'Media', pct: 75, color: '#ffc107' };
        else s = { text: 'Fuerte', pct: 100, color: '#198754' };
        setPwStrength(s);
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isValidRUT = (rut) => /^[0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[0-9kK]{1}$/.test(rut);

    const validateForm = () => {
        const e = {};
        if (!form.firstName.trim()) e.firstName = 'El nombre es requerido';
        if (!form.lastName.trim()) e.lastName = 'Los apellidos son requeridos';
        if (!form.email.trim()) e.email = 'El correo electrónico es requerido';
        else if (!isValidEmail(form.email)) e.email = 'Ingresa un correo electrónico válido';
        if (!form.password) e.password = 'La contraseña es requerida';
        else if (form.password.length < 8) e.password = 'La contraseña debe tener al menos 8 caracteres';
        if (!form.confirmPassword) e.confirmPassword = 'Confirma tu contraseña';
        else if (form.password !== form.confirmPassword) e.confirmPassword = 'Las contraseñas no coinciden';
        if (form.rut.trim() && !isValidRUT(form.rut)) e.rut = 'Ingresa un RUT válido';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        
        if (!validateForm()) return;

        setLoading(true);
        setErrors({});

        const requestBody = {
            username: form.email,
            password: form.password,
            firstname: form.firstName,
            lastname: form.lastName,
            country: form.country,
            role: "USER"
        };

        // La constante AUTH_API_URL ya apunta a 8081
        console.log('Intentando registrar con:', requestBody);
        console.log('URL del backend:', AUTH_API_URL); 

        try {
            // CRÍTICO: Usamos AUTH_API_URL que es 8081
            const response = await fetch(AUTH_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });

            console.log('Status de respuesta:', response.status);
            console.log('Response OK:', response.ok);

            const data = await response.json();
            console.log('Datos recibidos:', data);

            if (response.ok) {
                console.log('Registro exitoso!');
                alert('¡Cuenta creada con éxito! Por favor, inicia sesión.');
                
                // Eliminamos el autologin (buena práctica para este flujo)
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                // Redirigir a Mi Cuenta (login)
                window.location.href = "/mi-cuenta"; 
                
            } else {
                console.error('Error del servidor:', data);
                setErrors({ 
                    general: data.error || "Error al crear la cuenta. Por favor, intenta nuevamente." 
                });
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            console.error("Detalles del error:", error.message);
            // Mensaje de error actualizado para reflejar el puerto 8081
            setErrors({ 
                general: `Error de conexión: ${error.message}. Verifica que el backend de AUTH esté corriendo en http://localhost:8081` 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-carr d-flex justify-content-center align-items-center ">
            <div className="container mt-5" style={{ maxWidth: '600px' }}>
                <h3 className="text-center mb-4">Registrarse</h3>
                
                {errors.general && (
                    <div className="alert alert-danger" role="alert">
                        {errors.general}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label">Nombre *</label>
                        <input 
                            name="firstName" 
                            value={form.firstName} 
                            onChange={handleChange} 
                            className="form-control"
                            disabled={loading}
                        />
                        {errors.firstName && <div className="text-danger small mt-1">{errors.firstName}</div>}
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Apellidos *</label>
                        <input 
                            name="lastName" 
                            value={form.lastName} 
                            onChange={handleChange} 
                            className="form-control"
                            disabled={loading}
                        />
                        {errors.lastName && <div className="text-danger small mt-1">{errors.lastName}</div>}
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">Fecha de nacimiento</label>
                        <input 
                            name="birthDate" 
                            value={form.birthDate} 
                            onChange={handleChange} 
                            type="date" 
                            className="form-control"
                            disabled={loading}
                        />
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">Rut (Opcional)</label>
                        <input 
                            name="rut" 
                            value={form.rut} 
                            onChange={handleChange} 
                            className="form-control" 
                            placeholder="12.345.678-9"
                            disabled={loading}
                        />
                        {errors.rut && <div className="text-danger small mt-1">{errors.rut}</div>}
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">Sexo</label>
                        <select 
                            name="gender" 
                            value={form.gender} 
                            onChange={handleChange} 
                            className="form-select"
                            disabled={loading}
                        >
                            <option value="">Seleccione</option>
                            <option value="male">Masculino</option>
                            <option value="female">Femenino</option>
                            <option value="other">Otro</option>
                        </select>
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Correo electrónico *</label>
                        <input 
                            name="email" 
                            value={form.email} 
                            onChange={handleChange} 
                            type="email" 
                            className="form-control" 
                            placeholder="correo@ejemplo.com"
                            disabled={loading}
                        />
                        {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Contraseña *</label>
                        <input 
                            name="password" 
                            value={form.password} 
                            onChange={handleChange} 
                            type="password" 
                            className="form-control" 
                            placeholder="Crea una contraseña segura"
                            disabled={loading}
                        />
                        {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                        <div className="mt-2">
                            <div className="progress" style={{ height: 8, backgroundColor: '#e9ecef' }}>
                                <div 
                                    className="progress-bar" 
                                    role="progressbar" 
                                    style={{ width: `${pwStrength.pct}%`, backgroundColor: pwStrength.color }} 
                                />
                            </div>
                            <small style={{ color: pwStrength.color }}>{`Fuerza: ${pwStrength.text}`}</small>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Confirmar contraseña *</label>
                        <input 
                            name="confirmPassword" 
                            value={form.confirmPassword} 
                            onChange={handleChange} 
                            type="password" 
                            className="form-control"
                            disabled={loading}
                        />
                        {errors.confirmPassword && <div className="text-danger small mt-1">{errors.confirmPassword}</div>}
                    </div>

                    <div className="col-md-6 d-flex align-items-center">
                        <div className="form-check">
                            <input 
                                name="rememberMe" 
                                checked={form.rememberMe} 
                                onChange={handleChange} 
                                type="checkbox" 
                                className="form-check-input" 
                                id="rememberMe"
                                disabled={loading}
                            />
                            <label className="form-check-label" htmlFor="rememberMe">Recordarme</label>
                        </div>
                    </div>

                    <div className="col-12">
                        <button 
                            type="submit" 
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Creando cuenta...
                                </>
                            ) : (
                                "Crear una cuenta"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}