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
// GENERAR RESULTADOS SIMULADOS
// =========================================================================
function generateSimulatedResults(fileName, fileSize) {
    // Generar scores realistas: algunos altos, otros medios, otros bajos
    const resultados = ODS_DATA.map(ods => {
        // Score base con distribución realista
        let scoreFinal;
        const rand = Math.random();

        if (rand < 0.15) {
            // 15% de ODS tendrán scores altos (75-100%)
            scoreFinal = 0.75 + Math.random() * 0.25;
        } else if (rand < 0.40) {
            // 25% tendrán scores medios-altos (50-75%)
            scoreFinal = 0.50 + Math.random() * 0.25;
        } else if (rand < 0.70) {
            // 30% tendrán scores medios (25-50%)
            scoreFinal = 0.25 + Math.random() * 0.25;
        } else {
            // 30% tendrán scores bajos (0-25%)
            scoreFinal = Math.random() * 0.25;
        }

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
            mencionado: mencionado
        };
    });

    // Ordenar por score ascendente (menor a mayor)
    resultados.sort((a, b) => a.score_final - b.score_final);

    const totalMencionados = resultados.filter(r => r.mencionado).length;
    const masRelevante = resultados[0];
    const palabrasSimuladas = Math.floor(800 + Math.random() * 3200);
    const caracteresSimulados = Math.floor(palabrasSimuladas * 5.5);

    return {
        total_mencionados: totalMencionados,
        ods_mas_relevante: masRelevante.nombre,
        score_mas_alto: masRelevante.score_final,
        detalle_por_ods: resultados,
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
// CREAR TARJETA ODS
// =========================================================================
function createODSCard(ods) {
    const { umbral, porcentaje, mencionado } = ods;

    // Determinar nivel visual
    let levelClass, badgeText;
    if (umbral >= 100) {
        levelClass = 'l100';
        badgeText = '🔥 Eje central';
    } else if (umbral >= 75) {
        levelClass = 'l75';
        badgeText = '🟡 Profundizado';
    } else if (umbral >= 50) {
        levelClass = 'l50';
        badgeText = '💚 Desarrollado';
    } else if (umbral >= 25) {
        levelClass = 'l25';
        badgeText = '🟢 Mencionado';
    } else {
        levelClass = 'l0';
        badgeText = '⚪ No detectado';
    }

    const scoreClass = mencionado ? 'active' : 'inactive';
    const progressPct = Math.min(porcentaje, 100);

    let progressClass = '';
    if (umbral > 0 && umbral <= 25) progressClass = 'p25';
    else if (umbral <= 50) progressClass = 'p50';
    else if (umbral <= 75) progressClass = 'p75';
    else if (umbral > 75) progressClass = 'p100';

    const noMentionHTML = !mencionado
        ? '<div class="ods-no-mention">No se detectaron menciones significativas</div>'
        : '';

    const card = document.createElement('div');
    card.className = 'ods-card';
    card.style.animationDelay = `${ods.ods_id * 0.03}s`;
    card.innerHTML = `
        <div class="ods-header">
            <span class="ods-badge">${ods.numero}</span>
            <span class="ods-level ${levelClass}">${badgeText}</span>
        </div>
        <div class="ods-name">${ods.nombre}</div>
        <div class="ods-score-row">
            <span class="ods-score-label">Coincidencia</span>
            <span class="ods-score-value ${scoreClass}">${porcentaje.toFixed(1)}%</span>
        </div>
        <div class="ods-progress">
            <div class="ods-progress-fill ${progressClass}"
                 style="width: 0%"></div>
        </div>
        ${noMentionHTML}
    `;

    // Animar barra de progreso después de un pequeño delay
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
