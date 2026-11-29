import { OrdenService } from '../services/orden.service.js';
import { ModalComponent } from '../components/modal.component.js';

export const ExcepcionesForm = {
    mecanicosCache: [],

    render() {
        return `
            <!-- MODAL: FALLA ADICIONAL EN EJECUCIÓN -->
            <div class="modal-overlay" id="modal-falla">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="alert-triangle"></i> Reportar Falla Adicional (Orden #<span id="falla-orden-lbl"></span>)</h2>
                        <button class="btn-close" data-close="modal-falla">&times;</button>
                    </div>
                    <form id="form-falla-post">
                        <input type="hidden" id="falla-orden-id">
                        <div class="form-group">
                            <label>Servicio Adicional Requerido</label>
                            <select id="falla-codigo-servicio" required>
                                <option value="COR-01">COR-01 - Reparación de frenos</option>
                                <option value="COR-02">COR-02 - Reparación de motor</option>
                                <option value="PREV-01">PREV-01 - Mantenimiento preventivo</option>
                                <option value="AJU-01">AJU-01 - Ajuste rápido</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Mecánico Asignado</label>
                            <select id="falla-mecanico-id" class="select-mecanico-exc" required></select>
                        </div>
                        <div class="form-group">
                            <label>Diagnóstico Técnico</label>
                            <input type="text" id="falla-diagnostico" required placeholder="Ej: Desgaste crítico en disco trasero">
                        </div>
                        <div class="form-group">
                            <label>Motivo del Retroceso a Cotizada</label>
                            <input type="text" id="falla-motivo" required placeholder="Ej: Hallazgo durante desarme">
                        </div>
                        <div class="form-group">
                            <label>Usuario Responsable</label>
                            <input type="text" id="falla-usuario" required value="Taller">
                        </div>
                        <button type="submit" class="btn btn-accent">Recotizar y Dejar Rastro</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: REASIGNAR MECÁNICO -->
            <div class="modal-overlay" id="modal-reasignar">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="user-check"></i> Reasignar Mecánico (Orden #<span id="reasig-orden-lbl"></span>)</h2>
                        <button class="btn-close" data-close="modal-reasignar">&times;</button>
                    </div>
                    <form id="form-reasignar-post">
                        <input type="hidden" id="reasig-orden-id">
                        <div class="form-group">
                            <label>Línea de Servicio</label>
                            <select id="reasig-linea-id" required></select>
                        </div>
                        <div class="form-group">
                            <label>Nuevo Mecánico</label>
                            <select id="reasig-mecanico-id" class="select-mecanico-exc" required></select>
                        </div>
                        <div class="form-group">
                            <label>Motivo de Reasignación</label>
                            <input type="text" id="reasig-motivo" required placeholder="Ej: Incapacidad o cambio de turno">
                        </div>
                        <div class="form-group">
                            <label>Usuario Responsable</label>
                            <input type="text" id="reasig-usuario" required value="Asesor">
                        </div>
                        <button type="submit" class="btn">Confirmar Reasignación</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: INCIDENTE EN TALLER -->
            <div class="modal-overlay" id="modal-incidente">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="shield-alert"></i> Registrar Incidente en Taller (Orden #<span id="inc-orden-lbl"></span>)</h2>
                        <button class="btn-close" data-close="modal-incidente">&times;</button>
                    </div>
                    <form id="form-incidente-post">
                        <input type="hidden" id="inc-orden-id">
                        <div class="form-group">
                            <label>Descripción del Daño</label>
                            <input type="text" id="inc-descripcion" required placeholder="Ej: Rayón en tapa lateral durante maniobra">
                        </div>
                        <div class="form-group">
                            <label>Costo Asumido por el Taller ($)</label>
                            <input type="number" id="inc-costo" required min="0" value="0">
                        </div>
                        <div class="form-group">
                            <label>Responsable del Registro</label>
                            <input type="text" id="inc-responsable" required value="Asesor">
                        </div>
                        <button type="submit" class="btn">Guardar Incidente (Sin Cobro al Cliente)</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: ORDEN DE GARANTÍA / RECLAMO -->
            <div class="modal-overlay" id="modal-garantia">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="award"></i> Reclamo por Garantía (Orden #<span id="gar-orden-lbl"></span>)</h2>
                        <button class="btn-close" data-close="modal-garantia">&times;</button>
                    </div>
                    <form id="form-garantia-post">
                        <input type="hidden" id="gar-orden-id">
                        <div class="form-group">
                            <label>Kilometraje Actual de la Moto</label>
                            <input type="number" id="gar-km" required min="1">
                        </div>
                        <div class="form-group">
                            <label>¿Fue intervenida por otro taller externo?</label>
                            <select id="gar-intervenida">
                                <option value="false">No (Garantía válida)</option>
                                <option value="true">Sí (Anula garantía)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Servicio de Garantía a Ejecutar</label>
                            <select id="gar-servicio" required>
                                <option value="COR-01">COR-01 - Reparación de frenos</option>
                                <option value="COR-02">COR-02 - Reparación de motor</option>
                                <option value="PREV-01">PREV-01 - Mantenimiento preventivo</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Mecánico Asignado</label>
                            <select id="gar-mecanico" class="select-mecanico-exc" required></select>
                        </div>
                        <div class="form-group">
                            <label>Detalle del Reclamo</label>
                            <input type="text" id="gar-diag" required placeholder="Ej: Falla recurrente o repuesto defectuoso">
                        </div>
                        <button type="submit" class="btn btn-accent">Generar Orden de Garantía ($0)</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: HISTORIAL DE AUDITORÍA E INCIDENTES -->
            <div class="modal-overlay" id="modal-historial">
                <div class="modal-container" style="max-width: 780px;">
                    <div class="modal-header">
                        <h2><i data-lucide="history"></i> Bitácora de Auditoría - Orden #<span id="hist-orden-lbl"></span></h2>
                        <button class="btn-close" data-close="modal-historial">&times;</button>
                    </div>
                    <div id="hist-contenido"></div>
                </div>
            </div>
        `;
    },

    poblarMecanicos() {
        document.querySelectorAll('.select-mecanico-exc').forEach(sel => {
            sel.innerHTML = '<option value="">Seleccione Mecánico...</option>';
            this.mecanicosCache.forEach(m => {
                const id = m.id ?? m.Id;
                const nombre = m.nombre ?? m.Nombre;
                sel.innerHTML += `<option value="${id}">${nombre}</option>`;
            });
        });
    },

    abrirFalla(ordenId) {
        this.poblarMecanicos();
        document.getElementById('falla-orden-id').value = ordenId;
        document.getElementById('falla-orden-lbl').textContent = ordenId;
        ModalComponent.open('modal-falla');
    },

    abrirReasignar(orden) {
        this.poblarMecanicos();
        document.getElementById('reasig-orden-id').value = orden.id;
        document.getElementById('reasig-orden-lbl').textContent = orden.id;
        const selLinea = document.getElementById('reasig-linea-id');
        selLinea.innerHTML = '';
        (orden.lineas || []).forEach(l => {
            selLinea.innerHTML += `<option value="${l.id}">Línea #${l.id}: ${l.nombreServicio} (Actual: ${l.nombreMecanico})</option>`;
        });
        ModalComponent.open('modal-reasignar');
    },

    abrirIncidente(ordenId) {
        document.getElementById('inc-orden-id').value = ordenId;
        document.getElementById('inc-orden-lbl').textContent = ordenId;
        ModalComponent.open('modal-incidente');
    },

    abrirGarantia(orden) {
        this.poblarMecanicos();
        document.getElementById('gar-orden-id').value = orden.id;
        document.getElementById('gar-orden-lbl').textContent = orden.id;
        document.getElementById('gar-km').value = orden.kilometrajeIngreso || 0;
        ModalComponent.open('modal-garantia');
    },

    abrirHistorial(orden) {
        document.getElementById('hist-orden-lbl').textContent = orden.id;
        const cont = document.getElementById('hist-contenido');
        const historial = orden.historialEstados || [];
        const incidentes = orden.incidentes || [];

        let html = '<h4>Cambios de Estado y Reasignaciones</h4>';
        if (historial.length === 0) {
            html += '<p style="color: var(--text-muted); margin-bottom: 1rem;">Sin registros de historial.</p>';
        } else {
            html += `<table><thead><tr><th>Fecha</th><th>Transición</th><th>Usuario (Rol)</th><th>Motivo</th></tr></thead><tbody>`;
            historial.forEach(h => {
                const fecha = new Date(h.fechaCambio).toLocaleString();
                html += `<tr>
                    <td>${fecha}</td>
                    <td><span class="badge">${h.estadoAnterior} → ${h.estadoNuevo}</span></td>
                    <td>${h.usuarioResponsable} (${h.rolResponsable})</td>
                    <td>${h.motivo}</td>
                </tr>`;
            });
            html += '</tbody></table>';
        }

        if (incidentes.length > 0) {
            html += '<h4 style="margin-top:1rem;">Incidentes Reportados en Taller</h4><ul>';
            incidentes.forEach(inc => {
                html += `<li><strong>${new Date(inc.fechaRegistro).toLocaleDateString()}:</strong> ${inc.descripcionDano} — Costo taller: $${(inc.costoAsumidoTaller || 0).toLocaleString()}</li>`;
            });
            html += '</ul>';
        }

        cont.innerHTML = html;
        ModalComponent.open('modal-historial');
    },

    setupListeners(onSuccess) {
        document.getElementById('form-falla-post')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ordenId = parseInt(document.getElementById('falla-orden-id').value);
            try {
                await OrdenService.agregarFallaAdicional(ordenId, {
                    linea: {
                        codigoServicio: document.getElementById('falla-codigo-servicio').value,
                        mecanicoId: parseInt(document.getElementById('falla-mecanico-id').value),
                        diagnostico: document.getElementById('falla-diagnostico').value,
                        repuestos: []
                    },
                    usuario: document.getElementById('falla-usuario').value,
                    motivo: document.getElementById('falla-motivo').value
                });
                alert('Falla adicional agregada. La orden retrocedió a Cotizada.');
                ModalComponent.close('modal-falla');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });

        document.getElementById('form-reasignar-post')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ordenId = parseInt(document.getElementById('reasig-orden-id').value);
            try {
                await OrdenService.reasignarMecanico(ordenId, {
                    lineaId: parseInt(document.getElementById('reasig-linea-id').value),
                    nuevoMecanicoId: parseInt(document.getElementById('reasig-mecanico-id').value),
                    usuario: document.getElementById('reasig-usuario').value,
                    motivo: document.getElementById('reasig-motivo').value
                });
                alert('Mecánico reasignado conservando historial.');
                ModalComponent.close('modal-reasignar');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });

        document.getElementById('form-incidente-post')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ordenId = parseInt(document.getElementById('inc-orden-id').value);
            try {
                await OrdenService.registrarIncidente(ordenId, {
                    descripcionDano: document.getElementById('inc-descripcion').value,
                    responsable: document.getElementById('inc-responsable').value,
                    costoAsumidoTaller: parseFloat(document.getElementById('inc-costo').value || 0)
                });
                alert('Incidente registrado sin costo para el cliente.');
                ModalComponent.close('modal-incidente');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });

        document.getElementById('form-garantia-post')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ordenId = parseInt(document.getElementById('gar-orden-id').value);
            try {
                await OrdenService.crearOrdenGarantia(ordenId, {
                    kilometrajeActual: parseInt(document.getElementById('gar-km').value),
                    intervenidaPorOtroTaller: document.getElementById('gar-intervenida').value === 'true',
                    lineasReclamo: [{
                        codigoServicio: document.getElementById('gar-servicio').value,
                        mecanicoId: parseInt(document.getElementById('gar-mecanico').value),
                        diagnostico: document.getElementById('gar-diag').value,
                        repuestos: []
                    }],
                    usuario: 'Asesor'
                });
                alert('Orden de garantía generada con valor $0.');
                ModalComponent.close('modal-garantia');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });
    }
};