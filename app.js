/* LOGIC & INTERACTIVITY: TARAXACUM INTERACTIVE */

// BASE DE DATOS DE LOS ESTUDIOS RELACIONADOS CON LAS PARTES DE LA PLANTA
const DATA_ESTUDIOS = {
    flor: {
        titulo: "Flor de Taraxacum officinale",
        badge: "Cáncer & Antioxidante",
        descripcion: "Las flores del diente de león concentran flavonoides, luteolina y fitoesteroles. Se analizan principalmente por su potencial antioxidante y protector celular.",
        estudios: [
            {
                titulo: "Evaluation of aqueous extracts of Taraxacum officinale on growth and invasion of breast and prostate cancer cells.",
                link: "https://pubmed.ncbi.nlm.nih.gov/18425335/",
                parte: "Extracto acuoso de flores",
                efecto: "Evaluación oncológica in vitro",
                resultados: "Se analizó el efecto del extracto de flores en líneas celulares MCF-7/AZ (mama) y LNCaP (próstata). Si bien el extracto de flores mostró un comportamiento antioxidante importante en ensayos químicos, su efecto inhibidor sobre el crecimiento y la invasión celular fue significativamente menor en comparación con los extractos de hojas maduras y raíz, concluyendo que la flor tiene menor actividad antitumoral directa en estas líneas específicas."
            }
        ]
    },
    hoja: {
        titulo: "Hojas de Taraxacum officinale",
        badge: "Cáncer, Hígado & Infecciones",
        descripcion: "Las hojas del diente de león son ricas en polifenoles, cumarinas y minerales (especialmente potasio). Poseen una acción diurética tradicional y fueron evaluadas ampliamente en los tres estudios debido a sus compuestos activos.",
        estudios: [
            {
                titulo: "Evaluation of aqueous extracts of Taraxacum officinale on growth and invasion of breast and prostate cancer cells.",
                link: "https://pubmed.ncbi.nlm.nih.gov/18425335/",
                parte: "Extracto acuoso de hojas maduras",
                efecto: "Antiproliferativo e inhibición de invasión celular",
                resultados: "El extracto de hoja madura demostró una inhibición marcada en el crecimiento de células tumorales de cáncer de mama (MCF-7/AZ) y bloqueó eficazmente la invasión celular de las células de cáncer de próstata (LNCaP) in vitro. Los investigadores identificaron cambios en factores de transcripción celular (como FAK y Src)."
            },
            {
                titulo: "Efectos hepatoprotector y antioxidante de Taraxacum officinale en el daño hepático agudo inducido por tetracloruro de carbono en la rata.",
                link: "https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S1870-01952013000400007",
                parte: "Extracto acuoso (fracción aérea - hojas/tallo)",
                efecto: "Hepatoprotección y regeneración in vivo",
                resultados: "El extracto acuoso protegió el parénquima hepático en modelos de ratas con daño agudo inducido por CCl4. Redujo las enzimas hepáticas en sangre (AST, ALT), disminuyó la peroxidación de lípidos (TBARS) y restableció el sistema antioxidante de las células del hígado (aumentando SOD, CAT y GPx)."
            },
            {
                titulo: "Acción antibacteriana in vitro del Taraxacum officinale frente al Acinetobacter baumannii*.",
                link: "http://www.scielo.org.bo/pdf/vrs/v7n20/a13-487-496.pdf",
                parte: "Extractos de hoja",
                efecto: "Antibacteriano in vitro",
                resultados: "Los ensayos microbiológicos por difusión en disco y dilución in vitro de los extractos de hoja no mostraron halos de inhibición ni eficacia inhibidora frente a cepas de la bacteria patógena intrahospitalaria A. baumannii."
            }
        ]
    },
    raiz: {
        titulo: "Raíz de Taraxacum officinale",
        badge: "Cáncer & Infecciones",
        descripcion: "La raíz contiene inulina, sesquiterpenlactonas, triterpenos y fitosteroles. Tradicionalmente se utiliza para estimular la producción de bilis (colerético) y mejorar la digestión.",
        estudios: [
            {
                titulo: "Evaluation of aqueous extracts of Taraxacum officinale on growth and invasion of breast and prostate cancer cells.",
                link: "https://pubmed.ncbi.nlm.nih.gov/18425335/",
                parte: "Extracto acuoso de raíz",
                efecto: "Bloqueo de invasión y antimetástasis",
                resultados: "El extracto de raíz demostró ser el más eficaz de los extractos evaluados para bloquear la invasión de células tumorales de cáncer de mama (MCF-7/AZ) a través de una matriz extracelular reconstituida. Se reportó que reduce la actividad bioquímica de las metaloproteinasas MMP-2 y MMP-9."
            },
            {
                titulo: "Acción antibacteriana in vitro del Taraxacum officinale frente al Acinetobacter baumannii*.",
                link: "http://www.scielo.org.bo/pdf/vrs/v7n20/a13-487-496.pdf",
                parte: "Extracto de raíz y combinación de hoja-raíz",
                efecto: "Antibacteriano in vitro",
                resultados: "Los extractos aislados de raíz y la combinación sinérgica hoja-raíz resultaron ineficaces frente a A. baumannii en todas las concentraciones ensayadas, sin registrar zonas de inhibición microbiana en los cultivos bacterianos."
            }
        ]
    }
};

// CASOS CLÍNICOS AUDITADOS CON RESPUESTAS DE INGRID QUAN (DIÁLOGOS ADAPTADOS A 10 SEGUNDOS)
const CASOS_CLINICOS = {
    carlos: {
        nombre: "Carlos (52 años)",
        condicion: "Consulta: Soporte digestivo/hepático",
        avatar: "👨‍💼",
        consulta: "Ingrid, tengo hígado graso leve. ¿Me recomienda té de Diente de León?",
        respuestaIngrid: "Hola Carlos. Sí, el diente de león protege el hígado. Tómalo como infusión de apoyo, pero sigue tu dieta médica.",
        justificacion: "<strong>Evidencia Científica:</strong> El estudio hepático en ratas con daño inducido por CCl4 demostró reducción de transaminasas AST/ALT, disminución de la peroxidación lipídica hepática y restauración de enzimas antioxidantes endógenas (SOD, CAT y GPx).<br><br><strong>Dosificación sugerida:</strong> Infusión de 3 gramos de hoja seca por taza de agua, tomada de 2 a 3 tazas al día, después de los alimentos. Nivel de Evidencia: In Vivo (Preclínica)."
    },
    sofia: {
        nombre: "Sofía (28 años)",
        condicion: "Consulta: Infección urinaria aguda",
        avatar: "👩‍💼",
        consulta: "Ingrid, tengo una infección urinaria. ¿Puedo curarme con té de Diente de León?",
        respuestaIngrid: "Hola Sofía. No, el diente de león no mata bacterias. Toma los antibióticos recetados por tu médico.",
        justificacion: "<strong>Evidencia Científica:</strong> El estudio microbiológico in vitro evaluó extractos acuosos de hoja, raíz y mezcla de hoja-raíz contra cepas de A. baumannii por método de difusión. Los resultados reportaron halos de inhibición nulos (ausencia de efectividad antimicrobiana directa).<br><br><strong>Criterio Fitoterapéutico:</strong> Contraindicado el uso de la planta como monoterapia antimicrobiana. Nivel de Evidencia: In Vitro (Evidencia negativa de eficacia bactericida frente a este patógeno). Es mandatorio usar tratamiento antibiótico convencional."
    },
    elena: {
        nombre: "Elena (45 años)",
        condicion: "Consulta: Cáncer de mama inicial",
        avatar: "👵",
        consulta: "Ingrid, tengo cáncer de mama inicial. ¿Puedo curarme con raíz de Diente de León?",
        respuestaIngrid: "Elena, no dejes la quimioterapia. El diente de león no cura el cáncer. Sigue tu tratamiento médico.",
        justificacion: "<strong>Evidencia Científica:</strong> Los ensayos oncológicos evaluaron extractos de hojas y raíces en cultivos de células MCF-7/AZ (mama) y LNCaP (próstata). Se observó inhibición del crecimiento celular y bloqueo de la invasión celular, con modulación de las metaloproteinasas MMP-2/9 y proteínas de adherencia (FAK, Src). Nivel de Evidencia: In Vitro (Preliminar de laboratorio).<br><br><strong>Criterio Clínico:</strong> Queda estrictamente contraindicada la recomendación del diente de león como sustituto oncológico. Debe priorizarse la oncología convencional basada en evidencia."
    }
};

// VARIABLES DE ESTADO
let casoActivo = "carlos";
let videoPlayState = false;
let videoTimerInterval = null;
let currentVideoSeconds = 0;
const totalVideoSeconds = 10; // Simulación de video de 10 segundos
let autoplayPlayFunction = null; // Rastrear la función de autoplay en clics de la página

// INSTANCIA AUDIO DE INSTRUCCIÓN (Para reproducir instrucciones.mp3 de ElevenLabs)
let audioInstruccion = null;
try {
    audioInstruccion = new Audio('instrucciones.mp3');
} catch (e) {
    console.log("Audio no cargado aún.");
}

// INICIALIZACIÓN
document.addEventListener("DOMContentLoaded", () => {
    initTabSystem();
    initBotanicaInteractiva();
    initSimulador();
    initPrintSystem();
    initAudioSystem();
    
    // Autoseleccionar la Flor en la pestaña 1 por defecto
    seleccionarPartePlanta("flor");
    
    // Iniciar reproducción automática de audio
    reproducirAudioAutomatico();
});

// 1. SISTEMA DE PESTAÑAS
function initTabSystem() {
    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");
    
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const target = tab.getAttribute("data-tab");
            
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));
            
            tab.classList.add("active");
            document.getElementById(target).classList.add("active");
            
            // Pausar simulación de video si cambia de pestaña
            detenerVideoSimulado();
            
            // Pausar audio si cambia de pestaña
            detenerAudioInstruccion();
        });
    });
}

// 2. BOTÁNICA INTERACTIVA (HOTSPOTS)
function initBotanicaInteractiva() {
    const hotspots = document.querySelectorAll(".hotspot");
    
    hotspots.forEach(spot => {
        spot.addEventListener("click", () => {
            const partName = spot.getAttribute("data-part");
            seleccionarPartePlanta(partName);
        });
    });
}

function seleccionarPartePlanta(partName) {
    const hotspots = document.querySelectorAll(".hotspot");
    hotspots.forEach(h => h.classList.remove("selected"));
    
    const selectedSpot = document.querySelector(`.hotspot[data-part="${partName}"]`);
    if (selectedSpot) {
        selectedSpot.classList.add("selected");
    }
    
    const data = DATA_ESTUDIOS[partName];
    if (!data) return;
    
    const detailCard = document.getElementById("detalle-cientifico-card");
    const placeholder = detailCard.querySelector(".placeholder-detail");
    const actualDetail = detailCard.querySelector(".actual-detail");
    
    placeholder.classList.add("hidden");
    actualDetail.classList.remove("hidden");
    
    document.getElementById("detail-part-name").textContent = data.titulo;
    const badge = document.getElementById("detail-part-badge");
    badge.textContent = data.badge;
    
    badge.className = "badge"; // reset
    if (partName === 'flor') badge.classList.add("badge-amber");
    else if (partName === 'hoja') badge.classList.add("badge-green");
    else badge.classList.add("badge-red");
    
    const container = document.getElementById("detail-studies-container");
    container.innerHTML = "";
    
    const descPara = document.createElement("p");
    descPara.className = "panel-instructions";
    descPara.style.marginBottom = "15px";
    descPara.textContent = data.descripcion;
    container.appendChild(descPara);
    
    data.estudios.forEach(estudio => {
        const card = document.createElement("div");
        card.className = "study-item-card";
        
        card.innerHTML = `
            <h4 class="study-title">${estudio.titulo}</h4>
            <a href="${estudio.link}" class="study-link" target="_blank">
                🔗 Ver Artículo Original (Scielo/PubMed)
            </a>
            <div class="study-grid-details">
                <div class="study-meta-field">
                    <strong>Parte Vegetal:</strong>
                    <span>${estudio.parte}</span>
                </div>
                <div class="study-meta-field">
                    <strong>Efecto Evaluado:</strong>
                    <span>${estudio.efecto}</span>
                </div>
            </div>
            <div class="study-results">
                <strong>Resultados y Hallazgos:</strong>
                <p>${estudio.resultados}</p>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// 3. LÓGICA DEL SIMULADOR CLÍNICO
function initSimulador() {
    const pacienteItems = document.querySelectorAll(".paciente-item");
    
    pacienteItems.forEach(item => {
        item.addEventListener("click", () => {
            pacienteItems.forEach(p => p.classList.remove("active"));
            item.classList.add("active");
            
            casoActivo = item.getAttribute("data-case");
            cargarCasoClinico(casoActivo);
        });
    });
    
    cargarCasoClinico(casoActivo);
}

function cargarCasoClinico(casoId) {
    const caso = CASOS_CLINICOS[casoId];
    if (!caso) return;
    
    // Inyectar datos del perfil del paciente
    document.getElementById("active-patient-avatar").textContent = caso.avatar;
    document.getElementById("active-patient-name").textContent = caso.nombre;
    document.getElementById("active-patient-condition").textContent = caso.condicion;
    
    // Inyectar consulta del paciente
    document.getElementById("patient-query-text").innerHTML = `
        <strong>${caso.nombre} dice:</strong><br>
        "${caso.consulta}"
    `;
    
    // Inyectar transcripción de la respuesta de Ingrid (Máx 10s)
    document.getElementById("avatar-transcription-text").innerHTML = `
        <strong>Ingrid dice:</strong><br>
        "${caso.respuestaIngrid}"
    `;
    
    // Inyectar justificación científica de Ingrid
    document.getElementById("scientific-justification-body").innerHTML = caso.justificacion;

    // Configurar la ruta del video real en el reproductor nativo
    const videoElement = document.getElementById("actual-case-video");
    if (videoElement) {
        videoElement.src = `${casoId}.mp4`;
        videoElement.load();
    }
}

// 4. LÓGICA DE AUDIO DE INSTRUCCIÓN (ELEVEN LABS)
function initAudioSystem() {
    const btnAudio = document.getElementById("btnInstructionAudio");
    if (!btnAudio) return;
    
    btnAudio.addEventListener("click", (e) => {
        // Detener propagación para evitar que el clic en el botón active el listener de body
        e.stopPropagation();
        
        // Desactivar el autoplay global ya que el usuario interactúa manualmente aquí
        desactivarAutoplayGlobal();
        
        if (!audioInstruccion) {
            try {
                audioInstruccion = new Audio('instrucciones.mp3');
                registrarAudioEndedListener();
            } catch (err) {
                alert("Sube el archivo instrucciones.mp3 a la carpeta para escuchar el audio.");
                return;
            }
        }
        
        // Controlar si el archivo no existe aún
        audioInstruccion.onerror = function() {
            alert("No se encontró el archivo 'instrucciones.mp3' en la carpeta. Genera tu voz en ElevenLabs, nómbrala 'instrucciones.mp3' y colócala junto a index.html.");
            detenerAudioInstruccion();
        };
        
        if (audioInstruccion.paused) {
            audioInstruccion.play()
                .then(() => {
                    btnAudio.innerHTML = `<span class="audio-icon">⏸</span> Pausar Guía`;
                    btnAudio.classList.add("playing");
                })
                .catch(err => {
                    console.log("Error al reproducir audio:", err);
                });
        } else {
            detenerAudioInstruccion();
        }
    });
    
    registrarAudioEndedListener();
}

function registrarAudioEndedListener() {
    if (audioInstruccion) {
        audioInstruccion.addEventListener("ended", () => {
            detenerAudioInstruccion();
        });
    }
}

function desactivarAutoplayGlobal() {
    if (autoplayPlayFunction) {
        document.body.removeEventListener("click", autoplayPlayFunction);
    }
}

function reproducirAudioAutomatico() {
    if (!audioInstruccion) {
        try {
            audioInstruccion = new Audio('instrucciones.mp3');
            registrarAudioEndedListener();
        } catch (e) {
            console.log("No se pudo instanciar el audio.");
            return;
        }
    }
    
    autoplayPlayFunction = () => {
        // Verificar si la pestaña botánica está activa en pantalla
        const tabBotanica = document.getElementById("tab-botanica");
        if (tabBotanica && tabBotanica.classList.contains("active")) {
            if (audioInstruccion.paused) {
                audioInstruccion.play()
                    .then(() => {
                        const btnAudio = document.getElementById("btnInstructionAudio");
                        if (btnAudio) {
                            btnAudio.innerHTML = `<span class="audio-icon">⏸</span> Pausar Guía`;
                            btnAudio.classList.add("playing");
                        }
                        desactivarAutoplayGlobal();
                    })
                    .catch(err => {
                        console.log("Autoplay bloqueado. Esperando clic...");
                    });
            } else {
                desactivarAutoplayGlobal();
            }
        } else {
            // Si el usuario hace clic fuera o cambia de pestaña al entrar, se apaga la autoreproducción
            desactivarAutoplayGlobal();
        }
    };
    
    // Intentar al cargar
    autoplayPlayFunction();
    
    // Escuchar clic en cualquier parte de la página, pero filtrado lógicamente por pestaña
    document.body.addEventListener("click", autoplayPlayFunction);
}

function detenerAudioInstruccion() {
    const btnAudio = document.getElementById("btnInstructionAudio");
    if (audioInstruccion) {
        audioInstruccion.pause();
        audioInstruccion.currentTime = 0;
    }
    if (btnAudio) {
        btnAudio.innerHTML = `<span class="audio-icon">🔊</span> Escuchar Guía`;
        btnAudio.classList.remove("playing");
    }
}

// 5. SISTEMA DE IMPRESIÓN PDF
function initPrintSystem() {
    const headerBtn = document.getElementById("headerPrintBtn");
    const bottomBtn = document.getElementById("bottomPrintBtn");
    
    const printAction = () => {
        window.print();
    };
    
    if (headerBtn) headerBtn.addEventListener("click", printAction);
    if (bottomBtn) bottomBtn.addEventListener("click", printAction);
}
