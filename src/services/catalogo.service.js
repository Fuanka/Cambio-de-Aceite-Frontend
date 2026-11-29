import { API_CONFIG, apiFetch } from '../config/api.config.js';

export const CatalogoService = {
    getServicios: () => apiFetch(API_CONFIG.ENDPOINTS.CATALOGO_SERVICIOS),
    getMecanicos: () => apiFetch(API_CONFIG.ENDPOINTS.CATALOGO_MECANICOS),
    getRepuestos: () => apiFetch(API_CONFIG.ENDPOINTS.CATALOGO_REPUESTOS),

    createMecanico: (dto) => apiFetch(API_CONFIG.ENDPOINTS.CATALOGO_MECANICOS, { method: 'POST', body: JSON.stringify(dto) }),
    createServicio: (dto) => apiFetch(API_CONFIG.ENDPOINTS.CATALOGO_SERVICIOS, { method: 'POST', body: JSON.stringify(dto) }),
    createRepuesto: (dto) => apiFetch(API_CONFIG.ENDPOINTS.CATALOGO_REPUESTOS, { method: 'POST', body: JSON.stringify(dto) }),
    reabastecerRepuesto: (codigo, cantidad) =>
        apiFetch(`${API_CONFIG.ENDPOINTS.CATALOGO_REPUESTOS}/${encodeURIComponent(codigo)}/reabastecer`, {
            method: 'POST',
            body: JSON.stringify({ cantidad })
        })
};