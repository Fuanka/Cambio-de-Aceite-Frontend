import { getRolActual, setRolActual } from "./config/api.config.js";
import { ClienteService } from "./services/cliente.service.js";
import { MotocicletaService } from "./services/motocicleta.service.js";
import { OrdenService } from "./services/orden.service.js";
import { CatalogoService } from "./services/catalogo.service.js";

import { ModalComponent } from "./components/modal.component.js";
import { ReportesComponent } from "./components/reportes.component.js";
import { ClienteForm } from "./forms/cliente.form.js";
import { MotocicletaForm } from "./forms/motocicleta.form.js";
import { OrdenForm } from "./forms/orden.form.js";
import { ExcepcionesForm } from "./forms/excepciones.form.js";
import { CatalogoForm } from './forms/catalogo.form.js';

let ordenesCache = [];

document.addEventListener("DOMContentLoaded", () => {
  renderModals();
  ModalComponent.initEvents();

  initRolSelector();
  initFormListeners();
  initTabs();
  loadAllData();
});

function initRolSelector() {
  const selRol = document.getElementById("select-rol-activo");
  if (!selRol) return;
  selRol.value = getRolActual();
  selRol.addEventListener("change", () => {
    setRolActual(selRol.value);
    ReportesComponent.load();
  });
}

function renderModals() {
    const div = document.createElement('div');
    div.innerHTML =
        ClienteForm.render() +
        MotocicletaForm.render() +
        OrdenForm.render() +
        ExcepcionesForm.render() +
        CatalogoForm.render();
    document.body.appendChild(div);
    if (window.lucide) window.lucide.createIcons();
}

function initFormListeners() {
  ClienteForm.setupListeners(() => loadClientes());
  MotocicletaForm.setupListeners(() => loadMotocicletas());
  OrdenForm.setupListeners(() => {
    loadOrdenes();
    loadCatalogo();
  });
  ExcepcionesForm.setupListeners(() => {
    loadOrdenes();
    loadCatalogo();
  });
 
    CatalogoForm.setupListeners(() => loadCatalogo());

    document.getElementById('btn-open-cat-stock')?.addEventListener('click', () => CatalogoForm.abrirReabastecer());
    document.getElementById('btn-open-cat-mec')?.addEventListener('click', () => ModalComponent.open('modal-cat-mecanico'));
    document.getElementById('btn-open-cat-rep')?.addEventListener('click', () => ModalComponent.open('modal-cat-repuesto'));
    document.getElementById('btn-open-cat-srv')?.addEventListener('click', () => ModalComponent.open('modal-cat-servicio'));

  document
    .getElementById("btn-open-cliente")
    ?.addEventListener("click", () => ModalComponent.open("modal-cliente"));
  document
    .getElementById("btn-open-moto")
    ?.addEventListener("click", () => ModalComponent.open("modal-motocicleta"));
  document.getElementById("btn-open-orden")?.addEventListener("click", () => {
    if (document.querySelectorAll(".linea-item").length === 0) {
      OrdenForm.addLinea();
    }
    ModalComponent.open("modal-orden");
  });
  document
    .getElementById("btn-refresh-reportes")
    ?.addEventListener("click", () => ReportesComponent.load());
}

function initTabs() {
  const buttons = document.querySelectorAll(".nav-btn");
  const tabs = document.querySelectorAll(".tab-content");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      buttons.forEach((b) => b.classList.remove("active"));
      tabs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(tabId)?.classList.add("active");

      if (tabId === "reportes") {
        ReportesComponent.load();
      }
    });
  });
}

async function loadAllData() {
  await Promise.all([
    loadClientes(),
    loadMotocicletas(),
    loadOrdenes(),
    loadCatalogo(),
  ]);
}

async function loadClientes() {
  try {
    const data = await ClienteService.getAll();
    const tbody = document.getElementById("tbl-clientes");
    const selectMoto = document.getElementById("moto-cliente-id");
    const selectOrden = document.getElementById("orden-cliente-select");

    if (tbody) tbody.innerHTML = "";
    if (selectMoto)
      selectMoto.innerHTML = '<option value="">Seleccione Cliente...</option>';
    if (selectOrden)
      selectOrden.innerHTML = '<option value="">Seleccione Cliente...</option>';

    data.forEach((c) => {
      const id = c.id || c.Id;
      const nombre = c.nombre || c.Nombre || c.razonSocial;
      const doc = c.documento || c.Documento;
      const tel = c.telefono || c.Telefono;
      const tipo = c.tipo || c.Tipo || "Particular";

      if (tbody) {
        tbody.innerHTML += `<tr><td>${id}</td><td>${doc}</td><td>${nombre}</td><td><span class="badge">${tipo}</span></td><td>${tel}</td></tr>`;
      }
      if (selectMoto)
        selectMoto.innerHTML += `<option value="${id}">${nombre} (${doc})</option>`;
      if (selectOrden)
        selectOrden.innerHTML += `<option value="${id}">${nombre} [${tipo}]</option>`;
    });
  } catch (e) {
    console.error(e);
  }
}

async function loadMotocicletas() {
  try {
    const [motos, clientes] = await Promise.all([
      MotocicletaService.getAll(),
      ClienteService.getAll(),
    ]);

    OrdenForm.motocicletasCache = motos;

    const tbody = document.getElementById("tbl-motos");
    if (tbody) tbody.innerHTML = "";

    motos.forEach((m) => {
      const placa = m.placa || m.Placa;
      const marca = m.marca || m.Marca;
      const clienteId = m.clienteId || m.ClienteId;

      const clienteObj = clientes.find((c) => (c.id || c.Id) === clienteId);
      const nombreCliente = clienteObj
        ? clienteObj.nombre || clienteObj.Nombre
        : `Cliente #${clienteId}`;

      if (tbody) {
        tbody.innerHTML += `<tr><td><strong>${placa}</strong></td><td>${marca}</td><td>${m.modelo || "-"}</td><td>${nombreCliente}</td></tr>`;
      }
    });
  } catch (e) {
    console.error("Error cargando motocicletas:", e);
  }
}

async function loadOrdenes() {
  try {
    const data = await OrdenService.getAll();
    ordenesCache = data;
    const tbody = document.getElementById("tbl-ordenes");
    if (!tbody) return;

    tbody.innerHTML = "";

    data.forEach((o) => {
      const id = o.id || o.Id;
      const mecanico =
        o.lineas && o.lineas.length > 0
          ? o.lineas[0].nombreMecanico
          : "Por Asignar";
      const servicio =
        o.lineas && o.lineas.length > 0
          ? o.lineas.map((l) => l.nombreServicio).join(", ")
          : "Servicio";
      const estado = o.estado || "Recibida";
      const total = o.valorTotal ? `$${o.valorTotal.toLocaleString()}` : "$0";
      const etiquetaGarantia = o.esOrdenDeGarantia
        ? ' <span class="badge" style="background:#10b981;">Garantía</span>'
        : "";

      tbody.innerHTML += `
                <tr>
                    <td><strong>#${id}</strong>${etiquetaGarantia}</td>
                    <td>Moto #${o.motocicletaId}</td>
                    <td>${mecanico}</td>
                    <td>${servicio}</td>
                    <td><span class="badge">${estado} (${total})</span></td>
                    <td style="display:flex; flex-wrap:wrap; gap:0.35rem;">
                        ${generarBotonesOrden(o)}
                    </td>
                </tr>
            `;
    });

    bindOrdenActionButtons();
  } catch (e) {
    console.error(e);
  }
}

function generarBotonesOrden(o) {
  const id = o.id || o.Id;
  const est = o.estado;
  const btnStyle = "padding: 0.25rem 0.5rem; font-size: 0.75rem; width: auto;";
  let btns = "";

  if (est === "Cotizada") {
    btns += `<button class="btn btn-accent btn-ord-accion" data-accion="autorizar" data-id="${id}" style="${btnStyle}">Autorizar</button>`;
    btns += `<button class="btn btn-ord-accion" data-accion="cerrar" data-id="${id}" style="${btnStyle}">Cerrar</button>`;
  } else if (est === "Autorizada") {
    btns += `<button class="btn btn-accent btn-ord-accion" data-accion="iniciar" data-id="${id}" style="${btnStyle}">Iniciar</button>`;
    btns += `<button class="btn btn-ord-accion" data-accion="reasignar" data-id="${id}" style="${btnStyle}">Reasignar</button>`;
  } else if (est === "EnEjecucion") {
    btns += `<button class="btn btn-accent btn-ord-accion" data-accion="terminar" data-id="${id}" style="${btnStyle}">Terminar</button>`;
    btns += `<button class="btn btn-ord-accion" data-accion="falla" data-id="${id}" style="${btnStyle}">+ Falla</button>`;
    btns += `<button class="btn btn-ord-accion" data-accion="reasignar" data-id="${id}" style="${btnStyle}">Reasignar</button>`;
    btns += `<button class="btn btn-ord-accion" data-accion="incidente" data-id="${id}" style="${btnStyle}">Incidente</button>`;
  } else if (est === "EnEsperaDeRepuesto") {
    btns += `<button class="btn btn-accent btn-ord-accion" data-accion="reanudar" data-id="${id}" style="${btnStyle}">Reanudar</button>`;
    btns += `<button class="btn btn-ord-accion" data-accion="falla" data-id="${id}" style="${btnStyle}">+ Falla</button>`;
  } else if (est === "Terminada") {
    btns += `<button class="btn btn-accent btn-ord-accion" data-accion="entregar" data-id="${id}" style="${btnStyle}">Entregar</button>`;
  } else if (est === "Entregada") {
    btns += `<button class="btn btn-ord-accion" data-accion="garantia" data-id="${id}" style="${btnStyle}">Garantía</button>`;
  }

  btns += `<button class="btn btn-ord-accion" data-accion="historial" data-id="${id}" style="${btnStyle} background: var(--bg-hover);">Historial</button>`;
  return btns;
}

function bindOrdenActionButtons() {
  document.querySelectorAll(".btn-ord-accion").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = parseInt(btn.getAttribute("data-id"));
      const accion = btn.getAttribute("data-accion");
      const orden = ordenesCache.find((x) => (x.id || x.Id) === id);

      try {
        if (accion === "autorizar") {
          await OrdenService.autorizar(id);
        } else if (accion === "iniciar") {
          await OrdenService.iniciarEjecucion(id);
        } else if (accion === "reanudar") {
          await OrdenService.reanudar(id);
        } else if (accion === "terminar") {
          await OrdenService.terminar(id);
        } else if (accion === "entregar") {
          const kmStr = prompt(
            "Kilometraje de entrega:",
            orden?.kilometrajeIngreso || "",
          );
          if (kmStr === null) return;
          await OrdenService.entregar(id, parseInt(kmStr));
        } else if (accion === "cerrar") {
          const motivo = prompt("Motivo de cierre sin ejecutar:");
          if (!motivo) return;
          await OrdenService.cerrarSinEjecutar(id, motivo);
        } else if (accion === "falla") {
          ExcepcionesForm.abrirFalla(id);
          return;
        } else if (accion === "reasignar" && orden) {
          ExcepcionesForm.abrirReasignar(orden);
          return;
        } else if (accion === "incidente") {
          ExcepcionesForm.abrirIncidente(id);
          return;
        } else if (accion === "garantia" && orden) {
          ExcepcionesForm.abrirGarantia(orden);
          return;
        } else if (accion === "historial" && orden) {
          const ordenDetallada = await OrdenService.getById(id);
          ExcepcionesForm.abrirHistorial(ordenDetallada);
          return;
        }

        await Promise.all([loadOrdenes(), loadCatalogo()]);
      } catch (err) {
        alert(err.message);
      }
    });
  });
}

async function loadCatalogo() {
    const tbody = document.getElementById('tbl-catalogo');
    try {
        const [servicios, mecanicos, repuestos] = await Promise.all([
            CatalogoService.getServicios(),
            CatalogoService.getMecanicos(),
            CatalogoService.getRepuestos()
        ]);

        OrdenForm.mecanicosCache = mecanicos;
        OrdenForm.serviciosCache = servicios;
        ExcepcionesForm.mecanicosCache = mecanicos;
        CatalogoForm.repuestosCache = repuestos;
        OrdenForm.repuestosCache = repuestos;
        OrdenForm.updateMecanicosSelects();

        if (!tbody) return;
        tbody.innerHTML = '';

        servicios.forEach(s => {
            const nombre = s.nombre || s.Nombre || s.descripcion;
            const min = s.minutosEstimados || 0;
            tbody.innerHTML += `<tr><td><span class="badge">Servicio</span></td><td>${nombre} (${min} min)</td><td>Nivel: ${s.nivelRequerido || '-'}</td></tr>`;
        });

        repuestos.forEach(r => {
            const estado = r.estado || (r.cantidadStock <= 0 ? 'Agotado' : 'Disponible');
            tbody.innerHTML += `<tr><td><span class="badge" style="background:#3b82f6; color:#ffffff;">Repuesto</span></td><td>${r.nombre} (${r.codigo}) — Stock: ${r.cantidadStock} [${estado}]</td><td>$${(r.precioVenta || 0).toLocaleString()}</td></tr>`;
        });

        mecanicos.forEach(m => {
            tbody.innerHTML += `<tr><td><span class="badge" style="background:#8b5cf6; color:#ffffff;">Mecánico</span></td><td>${m.nombre} (${m.nivel})</td><td>$${(m.tarifaPorHora || 0).toLocaleString()}/h</td></tr>`;
        });
    } catch (e) {
        console.error('Error al cargar catálogo:', e);
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="3" style="color:#ef4444;">No se pudo conectar con la API (${e.message}). Verifica que el backend esté ejecutándose en http://localhost:5080.</td></tr>`;
        }
    }
}
