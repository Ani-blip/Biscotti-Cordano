import { Navigate } from 'react-router-dom';
import { isAuthenticated, getUser } from '../utils/api';

/**
 * Componente que protege rutas requiriendo autenticación
 * @param {object} props - Propiedades del componente
 * @param {React.Component} props.children - Componentes hijos a renderizar si está autenticado
 * @param {string} props.requiredRole - Rol requerido (opcional, ejemplo: 'ADMIN')
 */
export default function ProtectedRoute({ children, requiredRole }) {
  // Verificar si el usuario está autenticado
  if (!isAuthenticated()) {
    // Si no está autenticado, redirigir al login
    return <Navigate to="/MiCuenta" replace />;
  }

  // Si se requiere un rol específico, verificar que el usuario lo tenga
  if (requiredRole) {
    const user = getUser();
    
    if (!user || user.role !== requiredRole) {
      // Si no tiene el rol requerido, redirigir a la página principal
      return <Navigate to="/" replace />;
    }
  }

  // Si está autenticado (y tiene el rol correcto si se requiere), renderizar los hijos
  return children;
}