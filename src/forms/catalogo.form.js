import { CatalogoService } from '../services/catalogo.service.js';
import { ModalComponent } from '../components/modal.component.js';

export const CatalogoForm = {
    repuestosCache: [],

    render() {
        return `
            <!-- MODAL: REABASTECER REPUESTO EXISTENTE -->
            <div class="modal-overlay" id="modal-cat-stock">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="package-plus"></i> Ingresar Stock a Repuesto Existente</h2>
                        <button class="btn-close" data-close="modal-cat-stock">&times;</button>
                    </div>
                    <form id="form-cat-stock">
                        <div class="form-group">
                            <label>Repuesto Existente</label>
                            <select id="cat-stock-codigo" required></select>
                        </div>
                        <div class="form-group">
                            <label>Cantidad que ingresa a bodega</label>
                            <input type="number" id="cat-stock-cantidad" required min="1" value="5">
                        </div>
                        <button type="submit" class="btn btn-accent">Sumar al Inventario</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: NUEVO MECÁNICO -->
            <div class="modal-overlay" id="modal-cat-mecanico">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="user-cog"></i> Registrar Mecánico</h2>
                        <button class="btn-close" data-close="modal-cat-mecanico">&times;</button>
                    </div>
                    <form id="form-cat-mecanico">
                        <div class="form-group">
                            <label>ID Mecánico (Número único)</label>
                            <input type="number" id="cat-mec-id" required min="1" placeholder="Ej: 4">
                        </div>
                        <div class="form-group">
                            <label>Nombre Completo</label>
                            <input type="text" id="cat-mec-nombre" required placeholder="Ej: Jorge Ramírez">
                        </div>
                        <div class="form-group">
                            <label>Nivel</label>
                            <select id="cat-mec-nivel" required>
                                <option value="Aprendiz">Aprendiz</option>
                                <option value="General" selected>General</option>
                                <option value="Especialista">Especialista</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Tarifa por Hora ($)</label>
                            <input type="number" id="cat-mec-tarifa" required min="0" value="40000">
                        </div>
                        <button type="submit" class="btn btn-accent">Guardar Mecánico</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: NUEVO REPUESTO -->
            <div class="modal-overlay" id="modal-cat-repuesto">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="package-plus"></i> Registrar Repuesto</h2>
                        <button class="btn-close" data-close="modal-cat-repuesto">&times;</button>
                    </div>
                    <form id="form-cat-repuesto">
                        <div class="form-group">
                            <label>Código</label>
                            <input type="text" id="cat-rep-codigo" required placeholder="Ej: BUJ-01">
                        </div>
                        <div class="form-group">
                            <label>Nombre del Repuesto</label>
                            <input type="text" id="cat-rep-nombre" required placeholder="Ej: Bujía Iridium">
                        </div>
                        <div class="form-group">
                            <label>Precio Costo ($)</label>
                            <input type="number" id="cat-rep-costo" required min="0">
                        </div>
                        <div class="form-group">
                            <label>Precio Venta ($)</label>
                            <input type="number" id="cat-rep-venta" required min="0">
                        </div>
                        <div class="form-group">
                            <label>Stock Inicial / Stock Mínimo</label>
                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem;">
                                <input type="number" id="cat-rep-stock" required min="0" placeholder="Stock actual">
                                <input type="number" id="cat-rep-minimo" required min="0" value="3" placeholder="Mínimo">
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Origen</label>
                            <select id="cat-rep-origen" required>
                                <option value="BodegaLocal">Bodega Local (1 día)</option>
                                <option value="Medellin">Medellín (3 días)</option>
                                <option value="Importado">Importado (8 días)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Garantía Fabricante (Opcional: Días / Km)</label>
                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem;">
                                <input type="number" id="cat-rep-gardias" min="0" placeholder="Días (ej: 180)">
                                <input type="number" id="cat-rep-garkm" min="0" placeholder="Km (ej: 6000)">
                            </div>
                        </div>
                        <button type="submit" class="btn btn-accent">Guardar Repuesto</button>
                    </form>
                </div>
            </div>

            <!-- MODAL: NUEVO SERVICIO -->
            <div class="modal-overlay" id="modal-cat-servicio">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2><i data-lucide="wrench"></i> Registrar Servicio</h2>
                        <button class="btn-close" data-close="modal-cat-servicio">&times;</button>
                    </div>
                    <form id="form-cat-servicio">
                        <div class="form-group">
                            <label>Código</label>
                            <input type="text" id="cat-srv-codigo" required placeholder="Ej: COR-03">
                        </div>
                        <div class="form-group">
                            <label>Tipo de Servicio</label>
                            <select id="cat-srv-tipo" required>
                                <option value="Preventivo">Preventivo (Con garantía)</option>
                                <option value="Correctivo" selected>Correctivo (Con garantía)</option>
                                <option value="AjusteRapido">Ajuste Rápido (&lt; 30 min, sin garantía)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Nombre</label>
                            <input type="text" id="cat-srv-nombre" required placeholder="Ej: Sincronización de carburador">
                        </div>
                        <div class="form-group">
                            <label>Descripción</label>
                            <input type="text" id="cat-srv-desc" required placeholder="Detalle del trabajo">
                        </div>
                        <div class="form-group">
                            <label>Minutos Estimados</label>
                            <input type="number" id="cat-srv-min" required min="1" value="60">
                        </div>
                        <div class="form-group">
                            <label>Nivel Requerido</label>
                            <select id="cat-srv-nivel" required>
                                <option value="Aprendiz">Aprendiz</option>
                                <option value="General" selected>General</option>
                                <option value="Especialista">Especialista</option>
                            </select>
                        </div>
                        <div class="form-group" id="grupo-km-objetivo">
                            <label>Kilometraje Objetivo (Solo Preventivo)</label>
                            <input type="number" id="cat-srv-km" min="1" value="5000">
                        </div>
                        <button type="submit" class="btn btn-accent">Guardar Servicio</button>
                    </form>
                </div>
            </div>
        `;
    },

    abrirReabastecer() {
        const sel = document.getElementById('cat-stock-codigo');
        if (sel) {
            sel.innerHTML = '';
            this.repuestosCache.forEach(r => {
                sel.innerHTML += `<option value="${r.codigo}">${r.codigo} - ${r.nombre} (Stock actual: ${r.cantidadStock})</option>`;
            });
        }
        ModalComponent.open('modal-cat-stock');
    },

    setupListeners(onSuccess) {
        document.getElementById('form-cat-stock')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                await CatalogoService.reabastecerRepuesto(
                    document.getElementById('cat-stock-codigo').value,
                    parseInt(document.getElementById('cat-stock-cantidad').value)
                );
                ModalComponent.close('modal-cat-stock');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });

        document.getElementById('form-cat-mecanico')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                await CatalogoService.createMecanico({
                    id: parseInt(document.getElementById('cat-mec-id').value),
                    nombre: document.getElementById('cat-mec-nombre').value,
                    nivel: document.getElementById('cat-mec-nivel').value,
                    tarifaPorHora: parseFloat(document.getElementById('cat-mec-tarifa').value),
                    disponible: true
                });
                ModalComponent.close('modal-cat-mecanico');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });

        document.getElementById('form-cat-repuesto')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const garDias = document.getElementById('cat-rep-gardias').value;
            const garKm = document.getElementById('cat-rep-garkm').value;
            try {
                await CatalogoService.createRepuesto({
                    codigo: document.getElementById('cat-rep-codigo').value,
                    nombre: document.getElementById('cat-rep-nombre').value,
                    precioCosto: parseFloat(document.getElementById('cat-rep-costo').value),
                    precioVenta: parseFloat(document.getElementById('cat-rep-venta').value),
                    cantidadStock: parseInt(document.getElementById('cat-rep-stock').value),
                    stockMinimo: parseInt(document.getElementById('cat-rep-minimo').value),
                    origen: document.getElementById('cat-rep-origen').value,
                    garantiaFabricanteDias: garDias ? parseInt(garDias) : null,
                    garantiaFabricanteKm: garKm ? parseInt(garKm) : null
                });
                ModalComponent.close('modal-cat-repuesto');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });

        document.getElementById('form-cat-servicio')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                await CatalogoService.createServicio({
                    codigo: document.getElementById('cat-srv-codigo').value,
                    tipo: document.getElementById('cat-srv-tipo').value,
                    nombre: document.getElementById('cat-srv-nombre').value,
                    descripcion: document.getElementById('cat-srv-desc').value,
                    minutosEstimados: parseInt(document.getElementById('cat-srv-min').value),
                    nivelRequerido: document.getElementById('cat-srv-nivel').value,
                    kilometrajeObjetivo: parseInt(document.getElementById('cat-srv-km').value || 5000)
                });
                ModalComponent.close('modal-cat-servicio');
                e.target.reset();
                onSuccess?.();
            } catch (err) { alert(err.message); }
        });
    }
};