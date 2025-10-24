import { useState } from 'react';
import '../css/registrarse.css';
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
    rememberMe: true
  });
  const [errors, setErrors] = useState({});
  const [pwStrength, setPwStrength] = useState({ text: 'Sin contraseña', pct: 0, color: '#e9ecef' });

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

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (validateForm()) {
      alert('¡Cuenta creada con éxito! Bienvenido/a.');
      // enviar datos al servidor
    }
  };

  return (
    
    <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="container mt-5" style={{ maxWidth: '600px' }}>
            <h3 className="text-center mb-4">Registrarse</h3>
        <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
            <label className="form-label">Nombre *</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} className="form-control" />
            {errors.firstName && <div className="text-danger small mt-1">{errors.firstName}</div>}
            </div>

            <div className="col-md-6">
            <label className="form-label">Apellidos *</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} className="form-control" />
            {errors.lastName && <div className="text-danger small mt-1">{errors.lastName}</div>}
            </div>

            <div className="col-md-4">
            <label className="form-label">Fecha de nacimiento</label>
            <input name="birthDate" value={form.birthDate} onChange={handleChange} type="date" className="form-control" />
            </div>

            <div className="col-md-4">
            <label className="form-label">Rut (Opcional)</label>
            <input name="rut" value={form.rut} onChange={handleChange} className="form-control" placeholder="12.345.678-9" />
            {errors.rut && <div className="text-danger small mt-1">{errors.rut}</div>}
            </div>

            <div className="col-md-4">
            <label className="form-label">Sexo</label>
            <select name="gender" value={form.gender} onChange={handleChange} className="form-select">
                <option value="">Seleccione</option>
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
                <option value="other">Otro</option>
            </select>
            </div>

            <div className="col-md-6">
            <label className="form-label">Correo electrónico *</label>
            <input name="email" value={form.email} onChange={handleChange} type="email" className="form-control" placeholder="correo@ejemplo.com" />
            {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
            </div>

            <div className="col-md-6">
            <label className="form-label">Contraseña *</label>
            <input name="password" value={form.password} onChange={handleChange} type="password" className="form-control" placeholder="Crea una contraseña segura" />
            {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
            <div className="mt-2">
                <div className="progress" style={{ height: 8, backgroundColor: '#e9ecef' }}>
                <div className="progress-bar" role="progressbar" style={{ width: `${pwStrength.pct}%`, backgroundColor: pwStrength.color }} />
                </div>
                <small style={{ color: pwStrength.color }}>{`Fuerza: ${pwStrength.text}`}</small>
            </div>
            </div>

            <div className="col-md-6">
            <label className="form-label">Confirmar contraseña *</label>
            <input name="confirmPassword" value={form.confirmPassword} onChange={handleChange} type="password" className="form-control" />
            {errors.confirmPassword && <div className="text-danger small mt-1">{errors.confirmPassword}</div>}
            </div>

            <div className="col-md-6 d-flex align-items-center">
            <div className="form-check">
                <input name="rememberMe" checked={form.rememberMe} onChange={handleChange} type="checkbox" className="form-check-input" id="rememberMe" />
                <label className="form-check-label" htmlFor="rememberMe">Recordarme</label>
            </div>
            </div>

            <div className="col-12">
            <button type="submit" className="btn btn-primary w-100">Crear una cuenta</button>
            </div>
        </form>
        </div>
    </div>
  );
};