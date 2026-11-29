import { API_CONFIG, apiFetch } from '../config/api.config.js';

const BASE = API_CONFIG.ENDPOINTS.ORDENES;

export const OrdenService = {
    getAll: () => apiFetch(BASE),
    getById: (id) => apiFetch(`${BASE}/${id}`),
    create: (dto) => apiFetch(BASE, { method: 'POST', body: JSON.stringify(dto) }),

    // Flujo de estados
    autorizar: (id) => apiFetch(`${BASE}/${id}/autorizar`, { method: 'POST' }),
    iniciarEjecucion: (id) => apiFetch(`${BASE}/${id}/iniciar-ejecucion`, { method: 'POST' }),
    reanudar: (id) => apiFetch(`${BASE}/${id}/reanudar`, { method: 'POST' }),
    terminar: (id) => apiFetch(`${BASE}/${id}/terminar`, { method: 'POST' }),
    entregar: (id, kilometrajeEntrega) =>
        apiFetch(`${BASE}/${id}/entregar`, {
            method: 'POST',
            body: JSON.stringify({ kilometrajeEntrega })
        }),
    cerrarSinEjecutar: (id, motivo) =>
        apiFetch(`${BASE}/${id}/cerrar-sin-ejecutar`, {
            method: 'POST',
            body: JSON.stringify({ motivo })
        }),

    // Casos excepcionales (Regla 8)
    agregarFallaAdicional: (id, dto) =>
        apiFetch(`${BASE}/${id}/falla-adicional`, { method: 'POST', body: JSON.stringify(dto) }),
    cerrarPorVencimiento: (id, dto) =>
        apiFetch(`${BASE}/${id}/cerrar-por-vencimiento`, { method: 'POST', body: JSON.stringify(dto) }),
    crearOrdenGarantia: (id, dto) =>
        apiFetch(`${BASE}/${id}/orden-garantia`, { method: 'POST', body: JSON.stringify(dto) }),
    registrarIncidente: (id, dto) =>
        apiFetch(`${BASE}/${id}/incidentes`, { method: 'POST', body: JSON.stringify(dto) }),
    reasignarMecanico: (id, dto) =>
        apiFetch(`${BASE}/${id}/reasignar-mecanico`, { method: 'POST', body: JSON.stringify(dto) })
};