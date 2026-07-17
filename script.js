/**
 * IA-simulate-read-pdf · Simulador de análisis ODS
 * 
 * Simula el análisis de un documento PDF contra los 17 Objetivos
 * de Desarrollo Sostenible. Todo el procesamiento es local en el
 * navegador — no se necesita backend.
 */

// =========================================================================
// DATOS: 17 ODS (Objetivos de Desarrollo Sostenible)
// =========================================================================
const ODS_DATA = [
    {
        id: 1,
        nombre: "Fin de la Pobreza",
        titulo: "ODS 1 - Fin de la Pobreza",
        keywords: ["pobreza", "indigencia", "vulnerabilidad económica", "protección social", "microcrédito"],
        descripcion: "Poner fin a la pobreza en todas sus formas en todo el mundo."
    },
    {
        id: 2,
        nombre: "Hambre Cero",
        titulo: "ODS 2 - Hambre Cero",
        keywords: ["hambre", "desnutrición", "seguridad alimentaria", "agricultura", "nutrición"],
        descripcion: "Poner fin al hambre, lograr la seguridad alimentaria y promover la agricultura sostenible."
    },
    {
        id: 3,
        nombre: "Salud y Bienestar",
        titulo: "ODS 3 - Salud y Bienestar",
        keywords: ["salud", "bienestar", "enfermedad", "vacuna", "atención médica", "salud pública"],
        descripcion: "Garantizar una vida sana y promover el bienestar para todos en todas las edades."
    },
    {
        id: 4,
        nombre: "Educación de Calidad",
        titulo: "ODS 4 - Educación de Calidad",
        keywords: ["educación", "enseñanza", "aprendizaje", "escuela", "universidad", "capacitación"],
        descripcion: "Garantizar una educación inclusiva, equitativa y de calidad para todos."
    },
    {
        id: 5,
        nombre: "Igualdad de Género",
        titulo: "ODS 5 - Igualdad de Género",
        keywords: ["género", "igualdad", "mujer", "discriminación", "empoderamiento femenino"],
        descripcion: "Lograr la igualdad de género y empoderar a todas las mujeres y las niñas."
    },
    {
        id: 6,
        nombre: "Agua Limpia y Saneamiento",
        titulo: "ODS 6 - Agua Limpia y Saneamiento",
        keywords: ["agua", "saneamiento", "higiene", "alcantarillado", "agua potable"],
        descripcion: "Garantizar la disponibilidad de agua y su gestión sostenible para todos."
    },
    {
        id: 7,
        nombre: "Energía Asequible y No Contaminante",
        titulo: "ODS 7 - Energía Asequible y No Contaminante",
        keywords: ["energía", "renovable", "electricidad", "energía solar", "eficiencia energética"],
        descripcion: "Garantizar el acceso a una energía asequible, segura y sostenible para todos."
    },
    {
        id: 8,
        nombre: "Trabajo Decente y Crecimiento Económico",
        titulo: "ODS 8 - Trabajo Decente y Crecimiento Económico",
        keywords: ["trabajo", "empleo", "crecimiento económico", "salario", "emprendimiento"],
        descripcion: "Promover el crecimiento económico sostenido y el trabajo decente para todos."
    },
    {
        id: 9,
        nombre: "Industria, Innovación e Infraestructura",
        titulo: "ODS 9 - Industria, Innovación e Infraestructura",
        keywords: ["industria", "innovación", "infraestructura", "tecnología", "investigación"],
        descripcion: "Construir infraestructuras resilientes, promover la industrialización y fomentar la innovación."
    },
    {
        id: 10,
        nombre: "Reducción de las Desigualdades",
        titulo: "ODS 10 - Reducción de las Desigualdades",
        keywords: ["desigualdad", "inequidad", "inclusión", "discriminación", "justicia social"],
        descripcion: "Reducir la desigualdad en y entre los países."
    },
    {
        id: 11,
        nombre: "Ciudades y Comunidades Sostenibles",
        titulo: "ODS 11 - Ciudades y Comunidades Sostenibles",
        keywords: ["ciudad", "urbano", "vivienda", "transporte público", "urbanización"],
        descripcion: "Lograr que las ciudades sean inclusivas, seguras, resilientes y sostenibles."
    },
    {
        id: 12,
        nombre: "Producción y Consumo Responsables",
        titulo: "ODS 12 - Producción y Consumo Responsables",
        keywords: ["consumo responsable", "reciclaje", "economía circular", "residuos", "sostenibilidad"],
        descripcion: "Garantizar modalidades de consumo y producción sostenibles."
    },
    {
        id: 13,
        nombre: "Acción por el Clima",
        titulo: "ODS 13 - Acción por el Clima",
        keywords: ["clima", "cambio climático", "calentamiento global", "emisiones", "carbono"],
        descripcion: "Adoptar medidas urgentes para combatir el cambio climático y sus efectos."
    },
    {
        id: 14,
        nombre: "Vida Submarina",
        titulo: "ODS 14 - Vida Submarina",
        keywords: ["océano", "mar", "vida marina", "pesca", "contaminación marina"],
        descripcion: "Conservar y utilizar sosteniblemente los océanos, los mares y los recursos marinos."
    },
    {
        id: 15,
        nombre: "Vida de Ecosistemas Terrestres",
        titulo: "ODS 15 - Vida de Ecosistemas Terrestres",
        keywords: ["bosque", "biodiversidad", "ecosistema", "deforestación", "conservación"],
        descripcion: "Proteger, restablecer y promover el uso sostenible de los ecosistemas terrestres."
    },
    {
        id: 16,
        nombre: "Paz, Justicia e Instituciones Sólidas",
        titulo: "ODS 16 - Paz, Justicia e Instituciones Sólidas",
        keywords: ["paz", "justicia", "derechos humanos", "corrupción", "transparencia"],
        descripcion: "Promover sociedades pacíficas e inclusivas y facilitar el acceso a la justicia para todos."
    },
    {
        id: 17,
        nombre: "Alianzas para Lograr los Objetivos",
        titulo: "ODS 17 - Alianzas para Lograr los Objetivos",
        keywords: ["alianza", "cooperación", "colaboración", "asociación", "multilateralismo"],
        descripcion: "Fortalecer los medios de implementación y revitalizar la Alianza Mundial para el Desarrollo Sostenible."
    }
];

// =========================================================================
// DATOS: 6 DIMENSIONES DE GESTIÓN INSTITUCIONAL
// Basadas en el marco de planificación, seguimiento y rendición
// de cuentas de programas y proyectos de desarrollo.
// =========================================================================
const DIMENSIONES = [
    { id: 'normativo',       nombre: 'Normativo-estratégica', abrev: 'Normativa',  icono: '📋', color: '#1a73e8' },
    { id: 'gobernanza',      nombre: 'Gobernanza y coordinación', abrev: 'Gobernanza', icono: '🤝', color: '#9334e6' },
    { id: 'implementacion',  nombre: 'Implementación',          abrev: 'Implement.', icono: '⚙️', color: '#34a853' },
    { id: 'medicion',        nombre: 'Medición y seguimiento',  abrev: 'Medición',   icono: '📊', color: '#f9ab00' },
    { id: 'financiamiento',  nombre: 'Financiamiento',          abrev: 'Financiam.', icono: '💰', color: '#e37400' },
    { id: 'rendicion',       nombre: 'Rendición de cuentas',    abrev: 'Rendición',  icono: '🔍', color: '#c5221f' }
];

const DIM_IDS = DIMENSIONES.map(d => d.id);

// Perfil de cada ODS: probabilidad (0-100%) de encontrar evidencia
// en cada dimensión de gestión institucional.
// Estos valores representan qué tan probable es que un documento
// que aborda este ODS contenga evidencia concreta para cada dimensión.
// D1 = Normativo-estratégica  |  D2 = Gobernanza
// D3 = Implementación         |  D4 = Medición y seguimiento
// D5 = Financiamiento         |  D6 = Rendición de cuentas
const ODS_DIMENSION_PROFILES = {
    1:  { normativo: 65, gobernanza: 35, implementacion: 60, medicion: 45, financiamiento: 55, rendicion: 25 },
    2:  { normativo: 60, gobernanza: 30, implementacion: 65, medicion: 40, financiamiento: 50, rendicion: 20 },
    3:  { normativo: 70, gobernanza: 40, implementacion: 60, medicion: 70, financiamiento: 55, rendicion: 30 },
    4:  { normativo: 75, gobernanza: 35, implementacion: 65, medicion: 65, financiamiento: 50, rendicion: 25 },
    5:  { normativo: 70, gobernanza: 45, implementacion: 45, medicion: 50, financiamiento: 35, rendicion: 30 },
    6:  { normativo: 60, gobernanza: 40, implementacion: 75, medicion: 50, financiamiento: 65, rendicion: 25 },
    7:  { normativo: 65, gobernanza: 35, implementacion: 75, medicion: 45, financiamiento: 70, rendicion: 20 },
    8:  { normativo: 65, gobernanza: 35, implementacion: 55, medicion: 45, financiamiento: 70, rendicion: 25 },
    9:  { normativo: 65, gobernanza: 30, implementacion: 75, medicion: 45, financiamiento: 75, rendicion: 20 },
    10: { normativo: 65, gobernanza: 40, implementacion: 45, medicion: 50, financiamiento: 45, rendicion: 25 },
    11: { normativo: 70, gobernanza: 55, implementacion: 75, medicion: 50, financiamiento: 60, rendicion: 30 },
    12: { normativo: 60, gobernanza: 30, implementacion: 55, medicion: 50, financiamiento: 50, rendicion: 25 },
    13: { normativo: 80, gobernanza: 50, implementacion: 60, medicion: 70, financiamiento: 60, rendicion: 40 },
    14: { normativo: 60, gobernanza: 35, implementacion: 55, medicion: 45, financiamiento: 50, rendicion: 20 },
    15: { normativo: 65, gobernanza: 40, implementacion: 60, medicion: 50, financiamiento: 50, rendicion: 25 },
    16: { normativo: 85, gobernanza: 70, implementacion: 45, medicion: 60, financiamiento: 40, rendicion: 80 },
    17: { normativo: 80, gobernanza: 70, implementacion: 40, medicion: 45, financiamiento: 65, rendicion: 55 }
};

// =========================================================================
// ESTADO DE LA APLICACIÓN
// =========================================================================
const state = {
    selectedFile: null,
    isAnalyzing: false,
    results: null
};

// =========================================================================
// REFERENCIAS DOM
// =========================================================================
const $ = (sel) => document.querySelector(sel);

const dom = {
    dropZone: $('.drop-zone'),
    fileInput: $('#file-input'),
    fileInfo: $('.file-info'),
    fileName: $('.file-info-name'),
    fileSize: $('.file-info-size'),
    fileRemove: $('.file-info-remove'),
    btnAnalyze: $('.btn-analyze'),
    progressArea: $('.progress-area'),
    progressFill: $('.progress-bar-fill'),
    progressStatus: $('.progress-status'),
    errorMsg: $('.error-msg'),
    summaryCard: $('.summary-card'),
    statMentioned: $('#stat-mentioned'),
    statMost: $('#stat-most'),
    statMostLabel: $('#stat-most-label'),
    statWords: $('#stat-words'),
    summaryText: $('.summary-text'),
    docInfo: $('.doc-info'),
    docName: $('#doc-name'),
    docSize: $('#doc-size'),
    docWords: $('#doc-words'),
    docChars: $('#doc-chars'),
    odsHeader: $('.ods-results-header'),
    odsGrid: $('.ods-grid'),
    dimSummary: $('.dim-summary'),
    dimSummaryGrid: $('.dim-summary-grid'),
    dimSummaryText: $('.dim-summary-text'),
    newAnalysisBtn: $('.btn-new-analysis'),
    newAnalysisWrap: $('.new-analysis-wrap'),
    footer: $('.footer')
};

// =========================================================================
// FUNCIONES AUXILIARES
// =========================================================================
function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function formatNumber(num) {
    return num.toLocaleString('es-PE');
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// =========================================================================
// MAPEAR A UMBRAL
// =========================================================================
function mapToThreshold(score) {
    const thresholds = [0, 25, 50, 75, 100];
    const percentage = score * 100;
    return thresholds.reduce((prev, curr) =>
        Math.abs(curr - percentage) < Math.abs(prev - percentage) ? curr : prev
    );
}

// =========================================================================
// GENERAR SCORES DE DIMENSIÓN PARA UN ODS (BINARIO: 0 o 1)
// Cada dimensión se evalúa como: ¿hay evidencia SÍ o NO?
// Se lanza un dado contra la probabilidad base del perfil.
// =========================================================================
function generateDimensionScores(odsId) {
    const profile = ODS_DIMENSION_PROFILES[odsId];
    if (!profile) {
        const result = {};
        DIM_IDS.forEach(dimId => { result[dimId] = 0; });
        return result;
    }

    const scores = {};

    DIM_IDS.forEach(dimId => {
        const probability = profile[dimId]; // 0-100 (% de probabilidad)
        // Tirar dado: si el número aleatorio es menor a la probabilidad,
        // hay evidencia (1), sino no hay (0)
        scores[dimId] = Math.random() * 100 < probability ? 1 : 0;
    });

    return scores;
}

// =========================================================================
// GENERAR RESUMEN AGREGADO DE DIMENSIONES
// =========================================================================
function computeDimensionSummary(resultados) {
    const summary = {};
    DIM_IDS.forEach(dimId => {
        let total = 0, count = 0;
        resultados.forEach(ods => {
            if (ods.dimensiones && ods.dimensiones[dimId] !== undefined) {
                total += ods.dimensiones[dimId];
                count++;
            }
        });
        summary[dimId] = count > 0 ? Math.round((total / count) * 1000) / 1000 : 0;
    });

    // Encontrar dimensión más fuerte y más débil
    let maxDim = DIM_IDS[0], minDim = DIM_IDS[0];
    DIM_IDS.forEach(dimId => {
        if (summary[dimId] > summary[maxDim]) maxDim = dimId;
        if (summary[dimId] < summary[minDim]) minDim = dimId;
    });

    const dimMax = DIMENSIONES.find(d => d.id === maxDim);
    const dimMin = DIMENSIONES.find(d => d.id === minDim);

    // Generar texto de resumen de dimensiones
    const maxPct = Math.round(summary[maxDim] * 100);
    const minPct = Math.round(summary[minDim] * 100);
    const texto = (
        `El análisis por dimensiones revela un enfoque predominantemente ` +
        `**${dimMax.icono} ${dimMax.nombre}** (${maxPct}% de coincidencia promedio), ` +
        `mientras que la dimensión con menor presencia es ` +
        `**${dimMin.icono} ${dimMin.nombre}** (${minPct}%).`
    );

    return { detalle: summary, dimension_max: maxDim, dimension_min: minDim, texto };
}

// =========================================================================
// GENERAR RESULTADOS SIMULADOS
// =========================================================================
function generateSimulatedResults(fileName, fileSize) {
    const resultados = ODS_DATA.map(ods => {
        // Generar scores por dimensión (binario: 0 o 1 por cada una)
        const dimensiones = generateDimensionScores(ods.id);

        // Score = dimensiones cumplidas / 6
        const dimValues = Object.values(dimensiones);
        const dimSum = dimValues.reduce((a, b) => a + b, 0);
        const scoreFinal = dimSum / 6;

        const porcentaje = Math.round(scoreFinal * 1000) / 10;
        const umbral = mapToThreshold(scoreFinal);
        const mencionado = umbral >= 25;

        return {
            ods_id: ods.id,
            numero: `ODS ${ods.id}`,
            nombre: ods.nombre,
            titulo: ods.titulo,
            score_final: Math.round(scoreFinal * 10000) / 10000,
            porcentaje: porcentaje,
            umbral: umbral,
            mencionado: mencionado,
            dimensiones: dimensiones,  // { normativo: 1, gobernanza: 0, ... }
            dimensiones_cumplidas: dimSum
        };
    });

    // Ordenar por score ascendente (menor a mayor)
    resultados.sort((a, b) => a.score_final - b.score_final);

    const totalMencionados = resultados.filter(r => r.mencionado).length;
    const masRelevante = resultados[resultados.length - 1]; // el último es el más alto
    const palabrasSimuladas = Math.floor(800 + Math.random() * 3200);
    const caracteresSimulados = Math.floor(palabrasSimuladas * 5.5);

    // Calcular resumen de dimensiones
    const resumenDim = computeDimensionSummary(resultados);

    return {
        total_mencionados: totalMencionados,
        ods_mas_relevante: masRelevante.nombre,
        score_mas_alto: masRelevante.score_final,
        detalle_por_ods: resultados,
        resumen_dimensiones: resumenDim,
        documento: {
            nombre_original: fileName,
            tamaño_kb: Math.round(fileSize / 1024 * 10) / 10,
            palabras_extraidas: palabrasSimuladas,
            caracteres_extraidos: caracteresSimulados
        },
        resumen: `El documento **'${fileName}'** menciona **${totalMencionados} de los 17** Objetivos de Desarrollo Sostenible. El ODS más relevante es **'${masRelevante.nombre}'** con un **${(masRelevante.score_final * 100).toFixed(1)}%** de coincidencia.`
    };
}

// =========================================================================
// SIMULAR ANÁLISIS CON PROGRESO
// =========================================================================
async function runSimulatedAnalysis() {
    if (!state.selectedFile || state.isAnalyzing) return;

    state.isAnalyzing = true;
    dom.btnAnalyze.disabled = true;

    // Resetear UI
    hideResults();
    dom.errorMsg.classList.remove('show');
    dom.progressArea.classList.add('show');
    dom.progressFill.style.width = '0%';

    try {
        // Paso 1: Guardando
        dom.progressStatus.innerHTML = '<span class="spinner"></span> 📄 Guardando archivo...';
        dom.progressFill.style.width = '10%';
        await sleep(600);

        // Paso 2: Extrayendo texto
        dom.progressStatus.innerHTML = '<span class="spinner"></span> 🔍 Extrayendo texto del PDF...';
        dom.progressFill.style.width = '25%';
        await sleep(800);

        // Paso 3: Analizando
        dom.progressStatus.innerHTML = '<span class="spinner"></span> 🧠 Analizando contenido...';
        dom.progressFill.style.width = '50%';
        await sleep(1000);

        // Paso 4: Generando resultados
        dom.progressStatus.innerHTML = '<span class="spinner"></span> 📊 Generando resultados...';
        dom.progressFill.style.width = '80%';
        await sleep(700);

        // Generar resultados simulados
        const results = generateSimulatedResults(
            state.selectedFile.name,
            state.selectedFile.size
        );
        state.results = results;

        // Completar
        dom.progressStatus.innerHTML = '<span class="spinner"></span> ✅ Análisis completado';
        dom.progressFill.style.width = '100%';
        await sleep(400);

        // Ocultar progreso
        dom.progressArea.classList.remove('show');

        // Mostrar resultados
        displayResults(results);

    } catch (err) {
        dom.progressArea.classList.remove('show');
        showError('Error al analizar el documento: ' + err.message);
    } finally {
        state.isAnalyzing = false;
        dom.btnAnalyze.disabled = false;
    }
}

// =========================================================================
// MOSTRAR RESUMEN DE DIMENSIONES
// =========================================================================
function displayDimensionSummary(resumenDim) {
    if (!resumenDim) return;

    dom.dimSummaryGrid.innerHTML = '';

    DIMENSIONES.forEach(dim => {
        const score = resumenDim.detalle[dim.id] || 0;
        const pct = Math.round(score * 100);
        const isMax = dim.id === resumenDim.dimension_max;
        const isMin = dim.id === resumenDim.dimension_min;

        const item = document.createElement('div');
        item.className = 'dim-summary-item';
        if (isMax) item.classList.add('dim-max');
        if (isMin) item.classList.add('dim-min');

        item.innerHTML = `
            <div class="dim-summary-header">
                <span class="dim-summary-icon">${dim.icono}</span>
                <span class="dim-summary-name">${dim.nombre}</span>
                <span class="dim-summary-pct">${pct}%</span>
                ${isMax ? '<span class="dim-summary-tag dim-tag-max">⬆ Mayor</span>' : ''}
                ${isMin ? '<span class="dim-summary-tag dim-tag-min">⬇ Menor</span>' : ''}
            </div>
            <div class="dim-summary-track">
                <div class="dim-summary-fill" style="width: 0%; background: ${dim.color}"></div>
            </div>
        `;

        dom.dimSummaryGrid.appendChild(item);

        // Animar barra
        setTimeout(() => {
            const fill = item.querySelector('.dim-summary-fill');
            if (fill) fill.style.width = `${pct}%`;
        }, 100 + DIMENSIONES.indexOf(dim) * 80);
    });

    dom.dimSummaryText.innerHTML = resumenDim.texto;
    dom.dimSummary.classList.add('show');
}

// =========================================================================
// MOSTRAR RESULTADOS
// =========================================================================
function displayResults(data) {
    const doc = data.documento;
    const sorted = [...data.detalle_por_ods].sort((a, b) => a.score_final - b.score_final);

    // Summary card
    dom.statMentioned.textContent = `${data.total_mencionados}/17`;
    dom.statMost.textContent = `🏆 ${data.ods_mas_relevante}`;
    dom.statMostLabel.textContent = `ODS más relevante (${(data.score_mas_alto * 100).toFixed(1)}%)`;
    dom.statWords.textContent = formatNumber(doc.palabras_extraidas);
    dom.summaryText.innerHTML = data.resumen;
    dom.summaryCard.classList.add('show');

    // Doc info
    dom.docName.textContent = doc.nombre_original;
    dom.docSize.textContent = `${doc.tamaño_kb} KB`;
    dom.docWords.textContent = formatNumber(doc.palabras_extraidas);
    dom.docChars.textContent = formatNumber(doc.caracteres_extraidos);
    dom.docInfo.classList.add('show');

    // Dimension Summary
    displayDimensionSummary(data.resumen_dimensiones);

    // ODS header
    dom.odsHeader.classList.add('show');

    // ODS grid
    dom.odsGrid.innerHTML = '';
    dom.odsGrid.classList.add('show');

    sorted.forEach(ods => {
        const card = createODSCard(ods);
        dom.odsGrid.appendChild(card);
    });

    // New analysis button
    dom.newAnalysisWrap.classList.add('show');

    // Footer
    dom.footer.classList.add('show');

    // Scroll a resultados
    dom.summaryCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =========================================================================
// CREAR CHECKBOX DE DIMENSIÓN PARA UN ODS
// Muestra ✅ si hay evidencia, ⬜ si no la hay
// =========================================================================
function createDimensionChecksHTML(dimensiones) {
    if (!dimensiones) return '';

    let html = '<div class="dims-bar">';
    DIMENSIONES.forEach(dim => {
        const tieneEvidencia = dimensiones[dim.id] === 1;
        html += `
            <div class="dim-check ${tieneEvidencia ? 'check-on' : 'check-off'}"
                 title="${tieneEvidencia ? '✅' : '⬜'} D${DIMENSIONES.indexOf(dim)+1}. ${dim.abrev}">
                <span class="dim-icon">${tieneEvidencia ? '✅' : '⬜'}</span>
                <span class="dim-check-label">${dim.abrev}</span>
            </div>`;
    });
    html += '</div>';
    return html;
}

// =========================================================================
// OBTENER TEXTO DE COMPROMISO INSTITUCIONAL
// =========================================================================
function getCompromisoLabel(dimCumplidas) {
    switch (dimCumplidas) {
        case 6: return { texto: '🔥 Compromiso Total',      clase: 'l100', pct: 100 };
        case 5: return { texto: '🧡 Compromiso Muy Alto',   clase: 'l100', pct: 83 };
        case 4: return { texto: '🟡 Compromiso Alto',       clase: 'l75',  pct: 67 };
        case 3: return { texto: '💛 Compromiso Medio',       clase: 'l50',  pct: 50 };
        case 2: return { texto: '💚 Compromiso Bajo',        clase: 'l25',  pct: 33 };
        case 1: return { texto: '🟢 Compromiso Mínimo',      clase: 'l25',  pct: 17 };
        default: return { texto: '⚪ Sin compromiso',        clase: 'l0',   pct: 0 };
    }
}

// =========================================================================
// CREAR TARJETA ODS
// =========================================================================
function createODSCard(ods) {
    const { umbral, porcentaje, mencionado, dimensiones, dimensiones_cumplidas } = ods;

    // Determinar nivel de compromiso institucional
    const compromiso = getCompromisoLabel(dimensiones_cumplidas || 0);
    const scoreClass = mencionado ? 'active' : 'inactive';
    const progressPct = Math.min(porcentaje, 100);

    let progressClass = '';
    if (umbral > 0 && umbral <= 25) progressClass = 'p25';
    else if (umbral <= 50) progressClass = 'p50';
    else if (umbral <= 75) progressClass = 'p75';
    else if (umbral > 75) progressClass = 'p100';

    const noMentionHTML = !mencionado
        ? '<div class="ods-no-mention">No se detectó compromiso institucional</div>'
        : '';

    const dimChecksHTML = createDimensionChecksHTML(dimensiones);

    const card = document.createElement('div');
    card.className = 'ods-card';
    card.style.animationDelay = `${ods.ods_id * 0.03}s`;
    card.innerHTML = `
        <div class="ods-header">
            <span class="ods-badge">${ods.numero}</span>
            <span class="ods-level ${compromiso.clase}">${compromiso.texto}</span>
        </div>
        <div class="ods-name">${ods.nombre}</div>
        <div class="ods-score-row">
            <span class="ods-score-label">Nivel de compromiso</span>
            <span class="ods-score-value ${scoreClass}">${dimensiones_cumplidas || 0}/6</span>
        </div>
        <div class="ods-progress">
            <div class="ods-progress-fill ${progressClass}"
                 style="width: 0%"></div>
        </div>
        <div class="dims-label">Evidencias por dimensión de gestión:</div>
        ${dimChecksHTML}
        ${noMentionHTML}
    `;

    // Animar barra de progreso principal
    setTimeout(() => {
        const fill = card.querySelector('.ods-progress-fill');
        if (fill) fill.style.width = `${progressPct}%`;
    }, 50);

    return card;
}

// =========================================================================
// OCULTAR RESULTADOS
// =========================================================================
function hideResults() {
    dom.summaryCard.classList.remove('show');
    dom.docInfo.classList.remove('show');
    dom.dimSummary.classList.remove('show');
    dom.odsHeader.classList.remove('show');
    dom.odsGrid.classList.remove('show');
    dom.newAnalysisWrap.classList.remove('show');
    dom.footer.classList.remove('show');
}

// =========================================================================
// MOSTRAR ERROR
// =========================================================================
function showError(msg) {
    dom.errorMsg.textContent = '❌ ' + msg;
    dom.errorMsg.classList.add('show');
    setTimeout(() => dom.errorMsg.classList.remove('show'), 5000);
}

// =========================================================================
// MANEJADORES DE EVENTOS
// =========================================================================

// Drag & drop visual feedback
dom.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dom.dropZone.classList.add('dragover');
});

dom.dropZone.addEventListener('dragleave', () => {
    dom.dropZone.classList.remove('dragover');
});

dom.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dom.dropZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileSelect(files[0]);
    }
});

// File input change
dom.fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileSelect(e.target.files[0]);
    }
});

// Click en drop zone abre el file picker
dom.dropZone.addEventListener('click', (e) => {
    if (e.target === dom.dropZone || e.target.closest('.drop-zone')) {
        dom.fileInput.click();
    }
});

// Remove file
dom.fileRemove.addEventListener('click', (e) => {
    e.stopPropagation();
    resetFileSelection();
});

// Analyze button
dom.btnAnalyze.addEventListener('click', runSimulatedAnalysis);

// New analysis button
dom.newAnalysisBtn.addEventListener('click', () => {
    resetFileSelection();
    resetAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================================================
// MANEJO DE SELECCIÓN DE ARCHIVO
// =========================================================================
function handleFileSelect(file) {
    // Validar tipo
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        showError('Solo se permiten archivos PDF');
        return;
    }

    // Validar tamaño (20 MB máximo)
    if (file.size > 20 * 1024 * 1024) {
        showError(`El archivo es demasiado grande (${formatSize(file.size)}). Máximo: 20 MB`);
        return;
    }

    if (file.size === 0) {
        showError('El archivo está vacío');
        return;
    }

    state.selectedFile = file;

    // Mostrar info del archivo
    dom.fileName.textContent = file.name;
    dom.fileSize.textContent = formatSize(file.size);
    dom.fileInfo.classList.add('show');

    // Habilitar botón
    dom.btnAnalyze.disabled = false;

    // Ocultar resultados previos
    if (state.results) {
        hideResults();
        state.results = null;
    }
}

function resetFileSelection() {
    state.selectedFile = null;
    dom.fileInput.value = '';
    dom.fileInfo.classList.remove('show');
    dom.btnAnalyze.disabled = true;
    dom.errorMsg.classList.remove('show');
}

function resetAll() {
    resetFileSelection();
    hideResults();
    dom.progressArea.classList.remove('show');
    dom.progressFill.style.width = '0%';
    dom.errorMsg.classList.remove('show');
    state.results = null;
}
