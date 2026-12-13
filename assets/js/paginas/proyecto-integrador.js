// ==========================================================================
// PROYECTO INTEGRADOR: PLAN DE MARKETING (Unidad V)
// Renderiza las vistas independientes (inicio, instrucciones, ejemplo, rubrica)
// a partir de los JSON modulares en assets/data/unidad-5/proyecto-integrador/.
// Depende de: data-manager.js, unidades-ui.js
// ==========================================================================

(function () {
    const UI = UnidadesUI;
    const BASE_JSON = 'assets/data/unidad-5/proyecto-integrador/';

    const formatoMoneda = valor => {
        const num = Number(valor) || 0;
        const signo = num < 0 ? '-' : '';
        const abs = Math.abs(num).toLocaleString('es-MX', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        return `${signo}$${abs}`;
    };

    function hero(eyebrow, titulo, lead, extra = '') {
        return `
            <section class="pi-hero">
                <p class="u-eyebrow">${UI.esc(eyebrow)}</p>
                <h1 class="pi-hero__title">${UI.esc(titulo)}</h1>
                <p class="pi-hero__lead">${UI.esc(lead)}</p>
                ${extra}
            </section>`;
    }

    // ---------- Vista: Portada del Proyecto Integrador ----------

    function renderInicio(proyecto) {
        const datos = UI.lista(proyecto.datos_generales).map(d => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(d.etiqueta)}</span>
                <strong class="pi-kpi-card__value" style="font-size: 1.05rem;">${UI.esc(d.valor)}</strong>
            </div>`).join('');

        const introObj = proyecto.introduccion_objetivo
            ? `<section class="pi-panel" aria-labelledby="piIntroObjTitulo">
                    <div class="pi-panel__head">
                        <h2 class="pi-panel__title" id="piIntroObjTitulo">
                            <i class="fas fa-bullseye" aria-hidden="true"></i> ${UI.esc(proyecto.introduccion_objetivo.titulo)}
                        </h2>
                    </div>
                    <p style="margin: 0 0 16px; color: var(--text-soft); line-height: 1.7;">${UI.esc(proyecto.introduccion_objetivo.texto)}</p>
                    ${datos ? `<div class="pi-kpi-grid" style="margin-bottom: 0;">${datos}</div>` : ''}
               </section>`
            : '';

        const tarjetas = UI.lista(proyecto.secciones).map(sec => {
            const disponible = String(sec.estado || '').toLowerCase().startsWith('disponible');
            const badgeClass = disponible ? 'pi-badge' : 'pi-badge pi-badge--pending';
            return `
                <article class="pi-section-card">
                    <div>
                        <span class="pi-section-card__icon"><i class="fas ${UI.esc(sec.icono)}" aria-hidden="true"></i></span>
                        <h2 class="pi-section-card__title">${UI.esc(sec.titulo)}</h2>
                        <p class="pi-section-card__desc">${UI.esc(sec.descripcion)}</p>
                        <span class="${badgeClass}">${UI.esc(sec.estado)}</span>
                    </div>
                    <div>
                        <a class="u-btn u-btn--primary" href="${UI.esc(DataManager.ruta(sec.url))}">
                            Consultar sección <i class="fas fa-arrow-right" aria-hidden="true"></i>
                        </a>
                    </div>
                </article>`;
        }).join('');

        return `
            ${hero('Unidad V · Proyecto integrador', proyecto.titulo, proyecto.subtitulo)}
            ${introObj}
            <section aria-label="Secciones del proyecto integrador">
                <div class="pi-sections-grid">${tarjetas}</div>
            </section>
            <div class="pi-pager">
                <a class="u-btn" href="${UI.esc(DataManager.ruta('unidades/unidad-05/index.html'))}">
                    <i class="fas fa-arrow-left" aria-hidden="true"></i> Volver a Unidad V
                </a>
            </div>`;
    }

    // ---------- Vista: Instrucciones ----------

    function renderInstrucciones(data) {
        const datos = UI.lista(data.datos_generales).map(d => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(d.etiqueta)}</span>
                <strong class="pi-kpi-card__value" style="font-size: 1.02rem;">${UI.esc(d.valor)}</strong>
            </div>`).join('');

        const intro = data.introduccion
            ? `<section class="pi-panel">
                    <div class="pi-panel__head">
                        <h2 class="pi-panel__title"><i class="fas fa-bullseye" aria-hidden="true"></i> ${UI.esc(data.introduccion.titulo)}</h2>
                    </div>
                    <p style="margin: 0 0 16px; color: var(--text-soft); line-height: 1.7;">${UI.esc(data.introduccion.texto)}</p>
                    ${datos ? `<div class="pi-kpi-grid" style="margin-bottom: 0;">${datos}</div>` : ''}
               </section>`
            : '';

        const fases = UI.lista(data.fases);

        const botonesFiltro = fases.map(f => `
            <button type="button" class="pi-phase-tab" data-inst-filtro="${UI.esc(f.id)}">
                <i class="fas ${UI.esc(f.icono)}" aria-hidden="true"></i>
                <span>${UI.esc(f.etiqueta)}</span>
            </button>`).join('');

        const tarjetasFases = fases.map((f, idx) => {
            const actividades = UI.lista(f.actividades).map((act, aIdx) => {
                const subpuntos = UI.lista(act.subpuntos).map(sp => `
                    <li style="margin-top: 6px; color: var(--text-soft);">
                        <strong style="color: var(--text-light);">${UI.esc(sp.nombre)}:</strong> ${UI.esc(sp.detalle)}
                    </li>`).join('');

                return `
                    <div class="pi-formula-card">
                        <h4>${idx + 1}.${aIdx + 1}. ${UI.esc(act.titulo)}</h4>
                        <p>${UI.esc(act.descripcion)}</p>
                        ${subpuntos ? `<ul style="margin: 8px 0 0; padding-left: 20px;">${subpuntos}</ul>` : ''}
                    </div>`;
            }).join('');

            return `
                <article class="pi-panel" data-inst-fase="${UI.esc(f.id)}">
                    <div class="pi-panel__head">
                        <span class="pi-badge">${UI.esc(f.vinculo_programa)}</span>
                        <h3 class="pi-panel__title" style="margin-top: 10px;">
                            <i class="fas ${UI.esc(f.icono)}" aria-hidden="true"></i> ${UI.esc(f.titulo)}
                        </h3>
                        <p class="pi-panel__subtitle"><strong>Objetivo:</strong> ${UI.esc(f.objetivo)}</p>
                    </div>
                    <div class="pi-formula-list" style="margin: 0;">${actividades}</div>
                </article>`;
        }).join('');

        return `
            ${hero('Proyecto integrador · Sección 1', data.titulo, data.subtitulo)}
            ${intro}
            <section aria-labelledby="piFasesDesarrolloTitulo">
                <div class="pi-panel" style="margin-bottom: 18px;">
                    <div class="pi-panel__head" style="margin-bottom: 12px;">
                        <h2 class="pi-panel__title" id="piFasesDesarrolloTitulo">2. Desarrollo del proyecto por fases (vinculado al programa)</h2>
                        <p class="pi-panel__subtitle">Filtra por fase específica o consulta todas las etapas de forma continua.</p>
                    </div>
                    <nav class="pi-phases-nav" style="margin-bottom: 0;" aria-label="Filtrar instrucciones por fase">
                        <button type="button" class="pi-phase-tab is-active" data-inst-filtro="ALL">
                            <i class="fas fa-layer-group" aria-hidden="true"></i>
                            <span>Todas las fases (${fases.length})</span>
                        </button>
                        ${botonesFiltro}
                    </nav>
                </div>
                <div id="piInstruccionesLista">${tarjetasFases}</div>
            </section>
            <div class="pi-pager">
                <a class="u-btn" href="${UI.esc(DataManager.ruta('unidades/unidad-05/proyecto-integrador/index.html'))}">
                    <i class="fas fa-arrow-left" aria-hidden="true"></i> Menú del proyecto integrador
                </a>
                <a class="u-btn u-btn--primary" href="${UI.esc(DataManager.ruta('unidades/unidad-05/proyecto-integrador/ejemplo.html'))}">
                    Ir al ejemplo Burbuja de Sidra <i class="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
            </div>`;
    }

    function inicializarFiltrosInstrucciones() {
        const botones = document.querySelectorAll('[data-inst-filtro]');
        const paneles = document.querySelectorAll('[data-inst-fase]');
        if (!botones.length || !paneles.length) return;

        botones.forEach(btn => {
            btn.addEventListener('click', () => {
                const filtro = btn.dataset.instFiltro;
                botones.forEach(b => b.classList.toggle('is-active', b === btn));
                paneles.forEach(panel => {
                    panel.style.display = (filtro === 'ALL' || panel.dataset.instFase === filtro) ? '' : 'none';
                });
            });
        });
    }

    // ---------- Vista: Rúbrica ----------

    function renderRubrica(data) {
        const resumen = UI.lista(data.resumen_evaluacion).map(r => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(r.etiqueta)}</span>
                <strong class="pi-kpi-card__value">${UI.esc(r.valor)}</strong>
                <span class="pi-kpi-card__detail">${UI.esc(r.detalle)}</span>
            </div>`).join('');

        const niveles = UI.lista(data.niveles).map(n => `<th>${UI.esc(n)}</th>`).join('');
        const filas = UI.lista(data.criterios).map(c => `
            <tr>
                <td><strong>${UI.esc(c.numero)}. ${UI.esc(c.criterio)}</strong></td>
                <td>${UI.esc(c.excelente)}</td>
                <td>${UI.esc(c.bueno)}</td>
                <td>${UI.esc(c.suficiente)}</td>
                <td>${UI.esc(c.insuficiente)}</td>
                <td class="pi-num"><strong>${UI.esc(c.ponderacion)}</strong></td>
            </tr>`).join('');

        return `
            ${hero('Proyecto integrador · Sección 3', data.titulo, data.subtitulo)}
            <section class="pi-panel">
                <div class="pi-note pi-note--info" style="margin-top: 0;">
                    <strong>Valoración académica:</strong> ${UI.esc(data.nota_ponderacion)}
                </div>
                ${resumen ? `<div class="pi-kpi-grid">${resumen}</div>` : ''}
                <div class="pi-table-wrap">
                    <table class="pi-table" style="min-width: 820px;" aria-label="Rúbrica de evaluación del proyecto integrador">
                        <thead>
                            <tr>
                                <th style="min-width: 180px;">Criterio</th>
                                ${niveles}
                                <th class="pi-num">Pond.</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filas}
                            <tr class="is-total">
                                <td colspan="5">PONDERACIÓN TOTAL DEL PROYECTO INTEGRADOR</td>
                                <td class="pi-num">100 %</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
            <div class="pi-pager">
                <a class="u-btn" href="${UI.esc(DataManager.ruta('unidades/unidad-05/proyecto-integrador/ejemplo.html'))}">
                    <i class="fas fa-arrow-left" aria-hidden="true"></i> Ver ejemplo Burbuja de Sidra
                </a>
                <a class="u-btn u-btn--primary" href="${UI.esc(DataManager.ruta('unidades/unidad-05/proyecto-integrador/index.html'))}">
                    Menú del proyecto integrador <i class="fas fa-th-large" aria-hidden="true"></i>
                </a>
            </div>`;
    }

    // ---------- Vista: Ejemplo Burbuja de Sidra (Fases independientes) ----------

    function renderEnPreparacion(faseData) {
        const apartados = UI.lista(faseData.apartados_previstos).map(a => `<li>${UI.esc(a)}</li>`).join('');
        const vinculo = faseData.vinculo_unidad
            ? `<div class="pi-note pi-note--info">
                    <strong>Vínculo curricular:</strong> ${UI.esc(faseData.vinculo_unidad)}
                    <div style="margin-top: 8px;">
                        <a class="u-btn" href="${UI.esc(DataManager.ruta('unidades/unidad-03/index.html'))}">
                            <i class="fas fa-arrow-left" aria-hidden="true"></i> Consultar Unidad III: Análisis estratégico
                        </a>
                    </div>
               </div>`
            : '';

        return `
            <section class="pi-panel">
                <div class="pi-panel__head">
                    <span class="pi-badge pi-badge--pending">Estructura preparada</span>
                    <h2 class="pi-panel__title" style="margin-top: 10px;">${UI.esc(faseData.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(faseData.subtitulo)}</p>
                </div>
                ${vinculo}
                <div class="pi-note">
                    <strong>Integración modular:</strong> ${UI.esc(faseData.nota_integracion)}
                </div>
                ${apartados ? `<h3>Apartados contemplados en esta fase</h3><ul>${apartados}</ul>` : ''}
            </section>`;
    }

    function renderIntroduccionBurbuja(data) {
        const parrafos = UI.lista(data.parrafos).map(p => `
            <p style="margin: 0 0 14px; color: var(--text-soft); line-height: 1.7;">${UI.esc(p)}</p>`).join('');

        const ejes = UI.lista(data.ejes_clave).map(e => `
            <article class="pi-conclusion-card">
                <h3><i class="fas ${UI.esc(e.icono)}" aria-hidden="true"></i> ${UI.esc(e.titulo)}</h3>
                <p>${UI.esc(e.texto)}</p>
            </article>`).join('');

        return `
            <section class="pi-panel">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(data.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(data.subtitulo)}</p>
                </div>
                ${data.nota_fuente ? `<div class="pi-note pi-note--info" style="margin-top: 0;">${UI.esc(data.nota_fuente)}</div>` : ''}
                ${parrafos}
                <div class="pi-conclusions-grid">${ejes}</div>
            </section>`;
    }

    function renderFase1(data) {
        const constDatos = UI.lista(data.constitucion?.datos).map(d => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(d.etiqueta)}</span>
                <strong class="pi-kpi-card__value" style="font-size: 1.08rem;">${UI.esc(d.valor)}</strong>
                <span class="pi-kpi-card__detail">${UI.esc(d.detalle)}</span>
            </div>`).join('');

        const valoresCards = UI.lista(data.filosofia?.valores).map(v => `
            <article class="pi-conclusion-card">
                <h3><i class="fas ${UI.esc(v.icono)}" aria-hidden="true"></i> ${UI.esc(v.nombre)}</h3>
                <p>${UI.esc(v.descripcion)}</p>
            </article>`).join('');

        const od = data.oferta_demanda || {};
        const indicadoresOd = UI.lista(od.indicadores_destino).map(k => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(k.etiqueta)}</span>
                <strong class="pi-kpi-card__value">${UI.esc(k.valor)}</strong>
                <span class="pi-kpi-card__detail">${UI.esc(k.detalle)}</span>
            </div>`).join('');

        const parrafosOd = UI.lista(od.contexto_parrafos).map(p => `
            <p style="margin: 0 0 12px; color: var(--text-soft); line-height: 1.7;">${UI.esc(p)}</p>`).join('');

        const graficasOd = UI.lista(od.graficas).map(g => `
            <figure class="pi-media-box" style="margin: 0;">
                <h4 style="margin: 0 0 10px; color: var(--text-light); font-size: 0.98rem;">${UI.esc(g.titulo)}</h4>
                <img src="${UI.esc(DataManager.ruta(g.imagen))}" alt="${UI.esc(g.alt)}" style="width: 100%; height: auto; border-radius: var(--radius-sm); background: #ffffff; display: block;">
                <figcaption style="margin-top: 10px; font-size: 0.84rem; color: var(--text-muted); line-height: 1.5;">
                    ${UI.esc(g.fuente)}
                    ${g.url_fuente ? `<br><a href="${UI.esc(g.url_fuente)}" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">${UI.esc(g.url_fuente)}</a>` : ''}
                </figcaption>
            </figure>`).join('');

        const perfilLista = UI.lista(od.perfil_turistas).map(item => `<li>${UI.esc(item)}</li>`).join('');

        const compFilas = UI.lista(od.competidores_directos).map((c, idx) => `
            <tr>
                <td>${idx + 1}</td>
                <td><strong>${UI.esc(c.nombre)}</strong></td>
                <td>${UI.esc(c.factor)}</td>
            </tr>`).join('');

        const fuentesLista = UI.lista(od.fuentes_seccion).map(f => `
            <li>
                ${UI.esc(f.etiqueta)}:
                <a href="${UI.esc(f.url)}" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline; word-break: break-all;">${UI.esc(f.url)}</a>
            </li>`).join('');

        const metasCards = UI.lista(data.fijacion_metas?.metas).map((m, idx) => `
            <div class="pi-formula-card">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                    <h4 style="margin: 0;">Meta ${idx + 1}: ${UI.esc(m.titulo)}</h4>
                    <span class="pi-badge">${UI.esc(m.indicador)}</span>
                </div>
                <p style="margin: 0;">${UI.esc(m.descripcion)}</p>
            </div>`).join('');

        const introTexto = data.introduccion || data.nota_fuente;

        return `
            ${introTexto ? `<div class="pi-note pi-note--info">${UI.esc(introTexto)}</div>` : ''}

            <section class="pi-panel" id="fase1-constitucion">
            ${data.nota_fuente ? `<div class="pi-note pi-note--info">${UI.esc(data.nota_fuente)}</div>` : ''}

            <section class="pi-panel" id="fase1-constitucion">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(data.constitucion.titulo)}</h2>
                    ${data.constitucion.nota_fuente ? `<p class="pi-panel__subtitle">${UI.esc(data.constitucion.nota_fuente)}</p>` : ''}
                </div>
                <div class="pi-kpi-grid" style="margin-bottom: 0;">${constDatos}</div>
            </section>

            <section class="pi-panel" id="fase1-filosofia">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(data.filosofia.titulo)}</h2>
                    ${data.filosofia.nota_fuente ? `<p class="pi-panel__subtitle">${UI.esc(data.filosofia.nota_fuente)}</p>` : ''}
                </div>
                <div class="pi-media-grid" style="margin-top: 0; margin-bottom: 18px;">
                    <div class="pi-media-box">
                        <h3><i class="fas fa-compass" aria-hidden="true"></i> Misión</h3>
                        <p style="margin: 0;">${UI.esc(data.filosofia.mision)}</p>
                    </div>
                    <div class="pi-media-box">
                        <h3><i class="fas fa-eye" aria-hidden="true"></i> Visión</h3>
                        <p style="margin: 0;">${UI.esc(data.filosofia.vision)}</p>
                    </div>
                </div>
                <h3 style="margin: 0 0 12px; font-size: 1.05rem; color: var(--text-light);">Valores institucionales</h3>
                <div class="pi-conclusions-grid" style="margin-top: 0;">${valoresCards}</div>
            </section>

            <section class="pi-panel" id="fase1-oferta-demanda">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(od.titulo)}</h2>
                    ${od.nota_fuente ? `<p class="pi-panel__subtitle">${UI.esc(od.nota_fuente)}</p>` : ''}
                </div>
                <div class="pi-kpi-grid">${indicadoresOd}</div>
                ${parrafosOd}

                <div class="pi-media-grid" style="margin: 18px 0;">${graficasOd}</div>

                <div class="pi-note pi-note--info">${UI.esc(od.analisis_oportunidad)}</div>

                <div class="pi-media-grid" style="margin-top: 16px;">
                    <div class="pi-media-box">
                        <h3><i class="fas fa-users-viewfinder" aria-hidden="true"></i> Demanda y perfil de turistas</h3>
                        <p>${UI.esc(od.demanda_descripcion)}</p>
                        <ul>${perfilLista}</ul>
                    </div>
                    <div class="pi-media-box">
                        <h3><i class="fas fa-campground" aria-hidden="true"></i> Oferta y competencia directa</h3>
                        <p>${UI.esc(od.oferta_descripcion)}</p>
                        <div class="pi-table-wrap" style="margin: 10px 0 0;">
                            <table class="pi-table" style="min-width: 100%;" aria-label="Competidores directos de Burbuja de Sidra">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Establecimiento competidor</th>
                                        <th>Criterio de selección</th>
                                    </tr>
                                </thead>
                                <tbody>${compFilas}</tbody>
                            </table>
                        </div>
                    </div>
                </div>

                ${fuentesLista ? `<div class="pi-note" style="margin-top: 16px; margin-bottom: 0;"><strong>Referencias consultadas en esta sección:</strong><ul style="margin: 8px 0 0; padding-left: 18px;">${fuentesLista}</ul></div>` : ''}
            </section>

            <section class="pi-panel" id="fase1-metas">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(data.fijacion_metas.titulo)}</h2>
                    ${data.fijacion_metas.nota_fuente ? `<p class="pi-panel__subtitle">${UI.esc(data.fijacion_metas.nota_fuente)}</p>` : ''}
                </div>
                <div class="pi-formula-list" style="margin: 0;">${metasCards}</div>
            </section>`;
    }

    function renderTacticas(sec) {
        const items = UI.lista(sec.items);
        const tarjetas = items.map(it => {
            const claseBadge = `pi-badge pi-badge--${it.cuadrante.toLowerCase()}`;
            return `
                <article class="pi-tactic-card" data-cuadrante="${UI.esc(it.cuadrante)}">
                    <div class="pi-tactic-card__top">
                        <span class="pi-tactic-card__code">(${UI.esc(it.codigo)})</span>
                        <span class="${claseBadge}">${UI.esc(it.cuadrante_nombre)}</span>
                    </div>
                    <div>
                        <div class="pi-tactic-card__label">Estrategia FODA</div>
                        <p>${UI.esc(it.estrategia_foda)}</p>
                    </div>
                    <div class="pi-tactic-card__arrow"><i class="fas fa-arrow-down" aria-hidden="true"></i> Táctica operativa</div>
                    <div>
                        <div class="pi-tactic-card__label">Aplicación táctica</div>
                        <p>${UI.esc(it.tactica)}</p>
                    </div>
                </article>`;
        }).join('');

        return `
            <section class="pi-panel" id="tacticas">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(sec.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(sec.descripcion)} <small>(${UI.esc(sec.nota_fuente)})</small></p>
                </div>
                <div class="pi-filter-bar" role="group" aria-label="Filtrar tácticas por cuadrante FODA">
                    <button type="button" class="pi-filter-btn is-active" data-filtro="ALL">Todas (${items.length})</button>
                    <button type="button" class="pi-filter-btn" data-filtro="FO">FO · Ofensivas</button>
                    <button type="button" class="pi-filter-btn" data-filtro="FA">FA · Defensivas</button>
                    <button type="button" class="pi-filter-btn" data-filtro="DO">DO · Reorientación</button>
                </div>
                <div class="pi-tactics-grid" id="piTacticsGrid">${tarjetas}</div>
            </section>`;
    }

    function renderPlanMedios(sec) {
        const objetivos = UI.lista(sec.objetivos_especificos).map(o => `
            <li>
                <strong>Objetivo:</strong> ${UI.esc(o.objetivo)}<br>
                <span style="color: var(--primary);"><strong>Meta:</strong> ${UI.esc(o.meta)}</span>
            </li>`).join('');

        const digitales = UI.lista(sec.medios_digitales).map(m => `<li><strong>${UI.esc(m.medio)}:</strong> ${UI.esc(m.detalle)}</li>`).join('');
        const analogicos = UI.lista(sec.medios_analogicos).map(m => `<li><strong>${UI.esc(m.medio)}:</strong> ${UI.esc(m.detalle)}</li>`).join('');
        const estrategias = UI.lista(sec.estrategias_comunicacion_promocion).map(e => `<li><strong>${UI.esc(e.herramienta)}:</strong> ${UI.esc(e.accion)}</li>`).join('');

        return `
            <section class="pi-panel" id="plan-medios">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(sec.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(sec.nota_fuente)}</p>
                </div>
                <div class="pi-note pi-note--info">
                    <strong>Objetivo general:</strong> ${UI.esc(sec.objetivo_general)}
                </div>
                <div class="pi-media-box" style="margin-bottom: 16px;">
                    <h3><i class="fas fa-bullseye" aria-hidden="true"></i> Objetivos específicos y metas</h3>
                    <ul>${objetivos}</ul>
                </div>
                <div class="pi-media-grid">
                    <div class="pi-media-box">
                        <h3><i class="fas fa-mobile-screen-button" aria-hidden="true"></i> Medios digitales</h3>
                        <ul>${digitales}</ul>
                    </div>
                    <div class="pi-media-box">
                        <h3><i class="fas fa-print" aria-hidden="true"></i> Medios analógicos</h3>
                        <ul>${analogicos}</ul>
                    </div>
                    <div class="pi-media-box">
                        <h3><i class="fas fa-bullhorn" aria-hidden="true"></i> Estrategias de comunicación y promoción</h3>
                        <ul>${estrategias}</ul>
                    </div>
                </div>
            </section>`;
    }

    function renderPresupuesto(sec) {
        const conceptos = UI.lista(sec.conceptos);
        const totalCalc = sec.total_calculado || conceptos.reduce((acc, c) => acc + c.costo_anual, 0);

        const filas = conceptos.map(c => {
            const pct = ((c.costo_anual / totalCalc) * 100).toFixed(1);
            return `
                <tr>
                    <td>${UI.esc(c.concepto)}</td>
                    <td class="pi-num">${UI.esc(c.frecuencia)}</td>
                    <td class="pi-num">${formatoMoneda(c.costo_unitario)}</td>
                    <td class="pi-num">${formatoMoneda(c.costo_anual)}</td>
                    <td class="pi-num">${pct} %</td>
                </tr>`;
        }).join('');

        const barras = conceptos
            .slice()
            .sort((a, b) => b.costo_anual - a.costo_anual)
            .map(c => {
                const pct = (c.costo_anual / totalCalc) * 100;
                return `
                    <div class="pi-bar-row">
                        <div class="pi-bar-row__meta">
                            <span>${UI.esc(c.concepto)}</span>
                            <strong>${formatoMoneda(c.costo_anual)} (${pct.toFixed(1)} %)</strong>
                        </div>
                        <div class="pi-bar-row__track" role="progressbar" aria-valuenow="${pct.toFixed(1)}" aria-valuemin="0" aria-valuemax="100">
                            <div class="pi-bar-row__fill" style="width: ${pct.toFixed(2)}%;"></div>
                        </div>
                    </div>`;
            }).join('');

        return `
            <section class="pi-panel" id="presupuesto">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(sec.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(sec.nota_fuente)}</p>
                </div>
                <div class="pi-table-wrap">
                    <table class="pi-table" aria-label="Presupuesto anual de marketing">
                        <thead>
                            <tr>
                                <th>Concepto</th>
                                <th class="pi-num">Frecuencia anual</th>
                                <th class="pi-num">Costo unitario</th>
                                <th class="pi-num">Costo anual</th>
                                <th class="pi-num">% sobre suma real</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filas}
                            <tr class="is-total">
                                <td colspan="3">TOTAL REPORTADO EN EL DOCUMENTO (p. 29)</td>
                                <td class="pi-num">${formatoMoneda(sec.total_documento)}</td>
                                <td class="pi-num">—</td>
                            </tr>
                            <tr class="is-subtotal">
                                <td colspan="3">Suma aritmética verificada de los 7 conceptos</td>
                                <td class="pi-num">${formatoMoneda(totalCalc)}</td>
                                <td class="pi-num">100.0 %</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="pi-note">
                    <strong>Observación aritmética:</strong> La tabla original reporta un total de <strong>${formatoMoneda(sec.total_documento)} MXN</strong>, mientras que la suma exacta de los conceptos listados asciende a <strong>${formatoMoneda(totalCalc)} MXN</strong> (diferencia de ${formatoMoneda(sec.diferencia_observada)} MXN). Se mantienen las cifras originales para respetar el caso del profesor y se documenta la observación para su validación.
                </div>
                <div class="pi-chart-box">
                    <h3><i class="fas fa-chart-bar" aria-hidden="true"></i> Distribución del presupuesto por concepto</h3>
                    <div class="pi-bars">${barras}</div>
                </div>
            </section>`;
    }

    function renderAnalisisFinanciero(sec) {
        const baseCards = UI.lista(sec.indicadores_base).map(k => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(k.etiqueta)}</span>
                <strong class="pi-kpi-card__value">${UI.esc(k.valor)}</strong>
                <span class="pi-kpi-card__detail">${UI.esc(k.detalle)}</span>
            </div>`).join('');

        const formulas = UI.lista(sec.procedimientos).map(p => `
            <div class="pi-formula-card">
                <h4>${UI.esc(p.titulo)}</h4>
                <code class="pi-formula-math">Fórmula: ${UI.esc(p.formula)}</code>
                <code class="pi-formula-math">Procedimiento: ${UI.esc(p.sustitucion)}</code>
                <p><strong>Interpretación:</strong> ${UI.esc(p.interpretacion)}</p>
            </div>`).join('');

        const filasEdo = UI.lista(sec.estado_resultados).map(r => {
            const cls = r.tipo === 'total' ? 'is-total' : (r.tipo === 'subtotal' ? 'is-subtotal' : '');
            return `
                <tr class="${cls}">
                    <td>${UI.esc(r.concepto)}</td>
                    <td class="pi-num">${formatoMoneda(r.importe)} MXN</td>
                </tr>`;
        }).join('');

        const kpiFinales = UI.lista(sec.resumen_kpis).map(k => `
            <div class="pi-kpi-card">
                <span class="pi-kpi-card__label">${UI.esc(k.nombre)}</span>
                <strong class="pi-kpi-card__value">${UI.esc(k.valor)}</strong>
                <span class="pi-kpi-card__detail">${UI.esc(k.subtexto)}</span>
            </div>`).join('');

        const baseMax = 945350;
        const barrasFin = [
            { label: 'Ingresos por ventas (511 noches)', monto: 945350 },
            { label: 'Utilidad bruta / Contribución marginal', monto: 613200 },
            { label: 'Resultado preliminar (Beneficio operativo)', monto: 507120 },
            { label: 'Costos variables estimados', monto: 332150 },
            { label: 'Punto de equilibrio en ventas ($163,552.27)', monto: 163552.27 },
            { label: 'Presupuesto anual de marketing', monto: 106080 }
        ].map(b => {
            const pct = (b.monto / baseMax) * 100;
            return `
                <div class="pi-bar-row">
                    <div class="pi-bar-row__meta">
                        <span>${UI.esc(b.label)}</span>
                        <strong>${formatoMoneda(b.monto)} MXN</strong>
                    </div>
                    <div class="pi-bar-row__track">
                        <div class="pi-bar-row__fill" style="width: ${pct.toFixed(2)}%;"></div>
                    </div>
                </div>`;
        }).join('');

        return `
            <section class="pi-panel" id="analisis-financiero">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(sec.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(sec.subtitulo)}</p>
                </div>

                <h3>Datos base del proyecto</h3>
                <div class="pi-kpi-grid">${baseCards}</div>

                <h3>Fórmulas, procedimiento e interpretación</h3>
                <div class="pi-formula-list">${formulas}</div>

                <h3>Estado de resultados proyectado (primer año)</h3>
                <div class="pi-table-wrap">
                    <table class="pi-table" aria-label="Estado de resultados proyectado">
                        <thead>
                            <tr>
                                <th>Concepto</th>
                                <th class="pi-num">Importe anual</th>
                            </tr>
                        </thead>
                        <tbody>${filasEdo}</tbody>
                    </table>
                </div>

                <div class="pi-chart-box">
                    <h3><i class="fas fa-chart-column" aria-hidden="true"></i> Comparativa financiera del primer año</h3>
                    <div class="pi-bars">${barrasFin}</div>
                </div>

                <h3 style="margin-top: 20px;">Indicadores clave de rentabilidad y equilibrio</h3>
                <div class="pi-kpi-grid">${kpiFinales}</div>
            </section>`;
    }

    function renderRutaCritica(sec) {
        const meses = UI.lista(sec.meses);
        const thMeses = meses.map(m => `<th>${UI.esc(m)}</th>`).join('');

        const filas = UI.lista(sec.actividades).map(act => {
            const celdas = meses.map((_, idx) => {
                const mesNum = idx + 1;
                const activo = mesNum >= act.inicio && mesNum <= act.fin;
                if (!activo) return `<td class="pi-gantt__cell"></td>`;
                const esHito = act.hito === mesNum;
                const cls = `pi-gantt__bar${act.critica ? ' pi-gantt__bar--critica' : ''}`;
                return `
                    <td class="pi-gantt__cell">
                        <span class="${cls}" title="${UI.esc(act.id)}: ${UI.esc(act.nombre)} (M${act.inicio}-M${act.fin})">
                            ${esHito ? '★' : ''}
                        </span>
                    </td>`;
            }).join('');

            return `
                <tr>
                    <td class="pi-gantt__act">${UI.esc(act.id)}: ${UI.esc(act.nombre)}</td>
                    ${celdas}
                </tr>`;
        }).join('');

        const notas = UI.lista(sec.observaciones_faltantes).map(n => `<li>${UI.esc(n)}</li>`).join('');

        return `
            <section class="pi-panel" id="ruta-critica">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(sec.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(sec.subtitulo)} · ${UI.esc(sec.descripcion)}</p>
                </div>
                <div class="pi-gantt-wrap" role="region" aria-label="Diagrama de Gantt de la ruta crítica">
                    <table class="pi-gantt">
                        <thead>
                            <tr>
                                <th class="pi-gantt__act">Actividad</th>
                                ${thMeses}
                            </tr>
                        </thead>
                        <tbody>${filas}</tbody>
                    </table>
                </div>
                <div class="pi-gantt-legend">
                    <span><i class="pi-legend-swatch" style="background:#d97757;"></i> Actividades destacadas en rojo en el diagrama original</span>
                    <span><i class="pi-legend-swatch" style="background:var(--accent);"></i> Actividades complementarias</span>
                    <span><strong>★</strong> Hito marcado en el diagrama original (A3 en M6; A4 y A8 en M8)</span>
                </div>
                <div class="pi-note" style="margin-top: 16px;">
                    <strong>Alcance documental de la ruta crítica:</strong>
                    <ul style="margin: 8px 0 0; padding-left: 18px;">${notas}</ul>
                </div>
            </section>`;
    }

    function renderValidacion(val) {
        if (!val) return '';
        const items = UI.lista(val.observaciones).map(o => `
            <div class="pi-obs-item">
                <h4><i class="fas fa-magnifying-glass" aria-hidden="true"></i> ${UI.esc(o.ubicacion)}</h4>
                <p><strong>Observación:</strong> ${UI.esc(o.problema)}</p>
                <p><strong>Cálculo original:</strong> ${UI.esc(o.original)}</p>
                <p><strong>Cálculo verificado:</strong> ${UI.esc(o.correcto)}</p>
            </div>`).join('');

        return `
            <details class="pi-details">
                <summary>
                    <i class="fas fa-clipboard-check" aria-hidden="true"></i>
                    ${UI.esc(val.titulo)} (${UI.lista(val.observaciones).length} observaciones detectadas)
                </summary>
                <p style="margin: 10px 0 0; font-size: 0.92rem; color: var(--text-soft);">${UI.esc(val.descripcion)}</p>
                <div class="pi-obs-list">${items}</div>
            </details>`;
    }

    function renderFase4(data) {
        return `
            <div class="pi-note pi-note--info">${UI.esc(data.introduccion)}</div>
            ${renderTacticas(data.aplicacion_tacticas)}
            ${renderPlanMedios(data.plan_medios)}
            ${renderPresupuesto(data.presupuesto)}
            ${renderAnalisisFinanciero(data.analisis_financiero)}
            ${renderRutaCritica(data.ruta_critica)}
            ${renderValidacion(data.validacion_academica)}`;
    }

    function renderConclusiones(data) {
        const tarjetas = UI.lista(data.ejes).map(e => `
            <article class="pi-conclusion-card">
                <h3><i class="fas ${UI.esc(e.icono)}" aria-hidden="true"></i> ${UI.esc(e.titulo)}</h3>
                <p>${UI.esc(e.texto)}</p>
            </article>`).join('');

        return `
            <section class="pi-panel">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(data.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(data.subtitulo)}</p>
                </div>
                <div class="pi-note">${UI.esc(data.aviso_editorial)}</div>
                <div class="pi-conclusions-grid">${tarjetas}</div>
            </section>`;
    }

    function renderBibliografia(data) {
        const refs = UI.lista(data.referencias).map(r => `
            <article class="pi-ref-card">
                <div class="pi-ref-card__meta">
                    <span>${UI.esc(r.tipo)}</span>
                    <span>${UI.esc(r.anio)}</span>
                </div>
                <p>
                    ${UI.esc(r.cita)}
                    ${r.url ? `<br><a href="${UI.esc(r.url)}" target="_blank" rel="noopener noreferrer">${UI.esc(r.url)}</a>` : ''}
                </p>
            </article>`).join('');

        return `
            <section class="pi-panel">
                <div class="pi-panel__head">
                    <h2 class="pi-panel__title">${UI.esc(data.titulo)}</h2>
                    <p class="pi-panel__subtitle">${UI.esc(data.subtitulo)}</p>
                </div>
                <div class="pi-note pi-note--info">${UI.esc(data.nota_editorial)}</div>
                <div class="pi-ref-list">${refs}</div>
            </section>`;
    }

    function inicializarFiltrosTacticas() {
        const botones = document.querySelectorAll('.pi-filter-btn');
        const tarjetas = document.querySelectorAll('#piTacticsGrid .pi-tactic-card');
        if (!botones.length || !tarjetas.length) return;

        botones.forEach(btn => {
            btn.addEventListener('click', () => {
                const filtro = btn.dataset.filtro;
                botones.forEach(b => b.classList.toggle('is-active', b === btn));
                tarjetas.forEach(card => {
                    card.style.display = (filtro === 'ALL' || card.dataset.cuadrante === filtro) ? '' : 'none';
                });
            });
        });
    }

    async function cargarFaseEjemplo(proyecto, faseId, app) {
        const fases = UI.lista(proyecto.fases_ejemplo);
        const indice = Math.max(0, fases.findIndex(f => f.id === faseId));
        const faseActual = fases[indice] || fases[0];

        const faseData = await DataManager.getArchivo(faseActual.archivo);

        const navFases = fases.map(f => {
            const activa = f.id === faseActual.id ? ' is-active' : '';
            return `
                <button type="button" class="pi-phase-tab${activa}" data-fase="${UI.esc(f.id)}" aria-current="${f.id === faseActual.id ? 'page' : 'false'}">
                    <i class="fas ${UI.esc(f.icono)}" aria-hidden="true"></i>
                    <span>${UI.esc(f.etiqueta)}</span>
                </button>`;
        }).join('');

        let cuerpo = '';
        if (faseData.estado === 'en_preparacion') {
            cuerpo = renderEnPreparacion(faseData);
        } else if (faseActual.id === 'introduccion') {
            cuerpo = renderIntroduccionBurbuja(faseData);
        } else if (faseActual.id === 'fase-1') {
            cuerpo = renderFase1(faseData);
        } else if (faseActual.id === 'fase-4') {
            cuerpo = renderFase4(faseData);
        } else if (faseActual.id === 'conclusiones') {
            cuerpo = renderConclusiones(faseData);
        } else if (faseActual.id === 'bibliografia') {
            cuerpo = renderBibliografia(faseData);
        }

        const anterior = fases[indice - 1];
        const siguiente = fases[indice + 1];
        const rutaMenu = UI.esc(DataManager.ruta('unidades/unidad-05/proyecto-integrador/index.html'));

        const btnAnterior = anterior
            ? `<button type="button" class="u-btn" data-fase="${UI.esc(anterior.id)}"><i class="fas fa-arrow-left" aria-hidden="true"></i> ${UI.esc(anterior.etiqueta)}</button>`
            : `<a class="u-btn" href="${rutaMenu}"><i class="fas fa-th-large" aria-hidden="true"></i> Menú del proyecto</a>`;

        const btnMenuCentral = anterior
            ? `<a class="u-btn" href="${rutaMenu}"><i class="fas fa-th-large" aria-hidden="true"></i> Menú del proyecto</a>`
            : '';

        const btnSiguiente = siguiente
            ? `<button type="button" class="u-btn u-btn--primary" data-fase="${UI.esc(siguiente.id)}">${UI.esc(siguiente.etiqueta)} <i class="fas fa-arrow-right" aria-hidden="true"></i></button>`
            : `<a class="u-btn u-btn--primary" href="${UI.esc(DataManager.ruta('unidades/unidad-05/proyecto-integrador/rubrica.html'))}">Ir a Rúbrica de evaluación <i class="fas fa-arrow-right" aria-hidden="true"></i></a>`;

        app.innerHTML = `
            ${hero('Proyecto integrador · Sección 2', 'Ejemplo de un plan de marketing: Burbuja de Sidra', 'Caso aplicado de glamping temático en Zacatlán de las Manzanas, Puebla. Selecciona una fase para consultarla de manera independiente.')}
            <nav class="pi-phases-nav" aria-label="Fases del ejemplo Burbuja de Sidra">${navFases}</nav>
            <div id="piFaseContenido">${cuerpo}</div>
            <div class="pi-pager">${btnAnterior}${btnMenuCentral}${btnSiguiente}</div>`;

        app.setAttribute('aria-busy', 'false');
        inicializarFiltrosTacticas();

        app.querySelectorAll('[data-fase]').forEach(el => {
            el.addEventListener('click', () => {
                const nuevaFase = el.dataset.fase;
                const url = new URL(window.location.href);
                url.searchParams.set('fase', nuevaFase);
                window.history.replaceState({}, '', url);
                cargarFaseEjemplo(proyecto, nuevaFase, app).then(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            });
        });
    }

    // ---------- Arranque ----------

    document.addEventListener('DOMContentLoaded', async () => {
        const app = document.getElementById('pi-app');
        const vista = document.body.dataset.piVista || 'inicio';
        if (!app) return;

        try {
            const proyecto = await DataManager.getArchivo(`${BASE_JSON}proyecto.json`);

            if (vista === 'inicio') {
                app.innerHTML = renderInicio(proyecto);
                app.setAttribute('aria-busy', 'false');
            } else if (vista === 'instrucciones') {
                const data = await DataManager.getArchivo(`${BASE_JSON}instrucciones.json`);
                app.innerHTML = renderInstrucciones(data);
                inicializarFiltrosInstrucciones();
                app.setAttribute('aria-busy', 'false');
            } else if (vista === 'rubrica') {
                const data = await DataManager.getArchivo(`${BASE_JSON}rubrica.json`);
                app.innerHTML = renderRubrica(data);
                app.setAttribute('aria-busy', 'false');
            } else if (vista === 'ejemplo') {
                const params = new URLSearchParams(window.location.search);
                const faseInicial = params.get('fase') || 'introduccion';
                await cargarFaseEjemplo(proyecto, faseInicial, app);
            }
        } catch (error) {
            UI.mostrarError(app, error);
        }
    });
})();