export const API_CONFIG = {
    BASE_URL: 'http://localhost:5080/api',
    ENDPOINTS: {
        CLIENTES: '/clientes',
        MOTOCICLETAS: '/motocicletas',
        ORDENES: '/ordenes',
        CATALOGO_SERVICIOS: '/catalogo/servicios',
        CATALOGO_MECANICOS: '/catalogo/mecanicos',
        CATALOGO_REPUESTOS: '/catalogo/repuestos',
        REPORTES_DASHBOARD: '/reportes/dashboard'
    }
};

export function getRolActual() {
    return localStorage.getItem('taller_rol') || 'Dueno';
}

export function setRolActual(rol) {
    localStorage.setItem('taller_rol', rol);
}

export async function apiFetch(endpoint, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        'X-Rol': getRolActual(),
        ...(options.headers || {})
    };

    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    if (!response.ok) {
        let mensaje = `Error ${response.status}`;
        try {
            const errBody = await response.json();
            mensaje = errBody.mensaje || errBody.message || errBody.title || JSON.stringify(errBody);
        } catch {
            // Conserva mensaje HTTP por defecto
        }
        throw new Error(mensaje);
    }

    if (response.status === 204) return null;
    return response.json();
}