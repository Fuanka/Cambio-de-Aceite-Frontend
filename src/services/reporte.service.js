import { API_CONFIG, apiFetch } from '../config/api.config.js';

export const ReporteService = {
    getDashboard: () => apiFetch(API_CONFIG.ENDPOINTS.REPORTES_DASHBOARD)
};