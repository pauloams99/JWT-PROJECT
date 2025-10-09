import { Navigate } from "react-router-dom"

/**
 * Componente de Ruta Privada (Validación).
 *
 * Revisa si existe un token de autenticación en el localStorage.
 * Si no existe, redirige al usuario a la página de login.
 * Si existe, renderiza el contenido (children).
 *
 * @param {object} props 
 @param {React.ReactNode} props.children 
 */
const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
        return <Navigate to='/login' replace />; 

    return children;
}}

export default PrivateRoute;