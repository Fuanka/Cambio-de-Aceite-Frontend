import { ReporteService } from '../services/reporte.service.js';

export const ReportesComponent = {
    async load() {
        const contenedor = document.getElementById('reportes-dashboard');
        if (!contenedor) return;

        try {
            const data = await ReporteService.getDashboard();
            const plataQuieta = (data.plataQuietaTotal || 0).toLocaleString();
            const totalFacturado = (data.facturacionPorTipoCliente || [])
                .reduce((acc, item) => acc + item.totalFacturado, 0).toLocaleString();

            contenedor.innerHTML = `
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                    <div class="card">
                        <span style="color: var(--text-muted); font-size: 0.85rem;">Plata Quieta en Inventario</span>
                        <h2 style="color: #f59e0b; margin-top: 0.5rem;">$${plataQuieta}</h2>
                    </div>
                    <div class="card">
                        <span style="color: var(--text-muted); font-size: 0.85rem;">Facturación Total Entregada</span>
                        <h2 style="color: #10b981; margin-top: 0.5rem;">$${totalFacturado}</h2>
                    </div>
                    <div class="card">
                        <span style="color: var(--text-muted); font-size: 0.85rem;">Órdenes Sin Movimiento (&gt; 5 días)</span>
                        <h2 style="color: #ef4444; margin-top: 0.5rem;">${(data.ordenesSinMovimiento || []).length}</h2>
                    </div>
                    <div class="card">
                        <span style="color: var(--text-muted); font-size: 0.85rem;">Repuestos Bajo Mínimo / Agotados</span>
                        <h2 style="margin-top: 0.5rem;">${(data.repuestosBajoMinimo || []).length}</h2>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div class="card">
                        <h3 style="margin-bottom: 0.75rem;">Facturación por Tipo de Cliente</h3>
                        <table>
                            <thead><tr><th>Tipo</th><th>Órdenes</th><th>Total</th></tr></thead>
                            <tbody>
                                ${(data.facturacionPorTipoCliente || []).map(f => `
                                    <tr><td><span class="badge">${f.tipoCliente}</span></td><td>${f.cantidadOrdenes}</td><td>$${f.totalFacturado.toLocaleString()}</td></tr>
                                `).join('') || '<tr><td colspan="3">Sin facturación registrada</td></tr>'}
                            </tbody>
                        </table>
                    </div>

                    <div class="card">
                        <h3 style="margin-bottom: 0.75rem;">Reclamaciones de Garantía por Mecánico</h3>
                        <table>
                            <thead><tr><th>Mecánico</th><th>Ejecutadas</th><th>Reclamos</th><th>%</th></tr></thead>
                            <tbody>
                                ${(data.reclamacionesPorMecanico || []).map(m => `
                                    <tr><td>${m.nombreMecanico}</td><td>${m.ordenesEjecutadas}</td><td>${m.reclamacionesGarantia}</td><td>${m.porcentajeReclamacion}%</td></tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div class="card">
                        <h3 style="margin-bottom: 0.75rem;">Órdenes Sin Movimiento (&gt; 5 días)</h3>
                        <table>
                            <thead><tr><th>Orden</th><th>Estado</th><th>Días</th><th>Alertas</th></tr></thead>
                            <tbody>
                                ${(data.ordenesSinMovimiento || []).map(o => `
                                    <tr>
                                        <td>#${o.ordenId}</td>
                                        <td>${o.estadoActual}</td>
                                        <td>${o.diasSinMovimiento} d</td>
                                        <td>${o.aplicaAbandonoLegal ? 'Abandono (90d)' : (o.aplicaBodegaje ? 'Bodegaje (30d)' : 'Seguimiento')}</td>
                                    </tr>
                                `).join('') || '<tr><td colspan="4">Sin órdenes estancadas</td></tr>'}
                            </tbody>
                        </table>
                    </div>

                    <div class="card">
                        <h3 style="margin-bottom: 0.75rem;">Top Motos de Flota con Más Ingresos</h3>
                        <table>
                            <thead><tr><th>Placa</th><th>Moto</th><th>Órdenes</th><th>Ingresos</th></tr></thead>
                            <tbody>
                                ${(data.topMotosFlota || []).map(m => `
                                    <tr><td><strong>${m.placa}</strong></td><td>${m.marcaModelo}</td><td>${m.cantidadOrdenes}</td><td>$${m.ingresosTotales.toLocaleString()}</td></tr>
                                `).join('') || '<tr><td colspan="4">Sin órdenes de flota entregadas</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="card">
                        <h3 style="margin-bottom: 0.75rem;">Repuestos Bajo Mínimo / Baja Rotación</h3>
                        <table>
                            <thead><tr><th>Código</th><th>Repuesto</th><th>Stock</th><th>Estado</th><th>Plata Quieta</th></tr></thead>
                            <tbody>
                                ${(data.repuestosBajaRotacion || []).map(r => `
                                    <tr>
                                        <td><strong>${r.codigo}</strong></td>
                                        <td>${r.nombre}</td>
                                        <td>${r.stockActual} / min ${r.stockMinimo}</td>
                                        <td><span class="badge">${r.estado}</span></td>
                                        <td>$${r.valorPlataQuieta.toLocaleString()}</td>
                                    </tr>
                                `).join('') || '<tr><td colspan="5">Sin repuestos con baja rotación</td></tr>'}
                            </tbody>
                        </table>
                    </div>

                    <div class="card">
                        <h3 style="margin-bottom: 0.75rem;">Tiempo Real vs. Estimado</h3>
                        <table>
                            <thead><tr><th>Orden</th><th>Estimado</th><th>Real</th><th>Cumplimiento</th></tr></thead>
                            <tbody>
                                ${(data.tiemposEntrega || []).map(t => `
                                    <tr>
                                        <td>#${t.ordenId}</td>
                                        <td>${t.diasEstimados} d</td>
                                        <td>${t.diasReales} d</td>
                                        <td><span class="badge" style="background:${t.cumplioPlazo ? '#10b981' : '#ef4444'};">${t.cumplioPlazo ? 'A tiempo' : 'Retrasada'}</span></td>
                                    </tr>
                                `).join('') || '<tr><td colspan="4">Sin órdenes entregadas aún</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        } catch (err) {
            contenedor.innerHTML = `<div class="card" style="color:#ef4444;">Acceso denegado o error cargando reportes: ${err.message}</div>`;
        }
    }
};