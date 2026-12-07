import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc, getDoc, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Configuración de Firebase integrada para evitar errores de ruta
const firebaseConfig = {
  apiKey: "AIzaSyDTE6kFiyxWwx6sluucK-o31ZNBTfPDEKg",
  authDomain: "perritos-de49c.firebaseapp.com",
  projectId: "perritos-de49c",
  storageBucket: "perritos-de49c.firebasestorage.app",
  messagingSenderId: "217223503434",
  appId: "1:217223503434:web:ea812c6fe302de984b50b3",
  measurementId: "G-JVKWKFDMD7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

let capturedImage = null;
let capturedImageAdopcion = null;
let map = null;
let marker = null;

// --- EXPOSICIÓN DE FUNCIONES PARA HTML ---
function exposedFunctions() {
    window.openCamera = openCamera;
    window.closeCamera = closeCamera;
    window.takeSnapshot = takeSnapshot;
    window.handleFileSelect = handleFileSelect;
    window.handleFileSelectAdopcion = handleFileSelectAdopcion;
    window.removeImage = removeImage;
    window.removeImageAdopcion = removeImageAdopcion;
    window.guardarDenuncia = guardarDenuncia;
    window.guardarAdopcion = guardarAdopcion;
    window.mostrarDenuncias = mostrarDenuncias;
    window.mostrarAdopciones = mostrarAdopciones;
    window.atender = atender;
    window.eliminar = eliminar;
    window.verDetalle = verDetalle;
    window.cerrarModal = cerrarModal;
    window.cerrarConfirmar = cerrarConfirmar;
    window.cerrarSuccess = cerrarSuccess;
    window.cerrarSuccessAdopcion = cerrarSuccessAdopcion;
    window.cerrarError = cerrarError;
    window.cerrarWarning = cerrarWarning;
    window.cerrarDeleteSuccess = cerrarDeleteSuccess;
    window.ampliarImagen = ampliarImagen;
    window.cerrarZoom = cerrarZoom;
    window.obtenerUbicacion = obtenerUbicacion;
    window.switchLocationMode = switchLocationMode;
    window.register = register;
    window.login = login;
    window.logout = logout;
    window.ejecutarEliminacion = ejecutarEliminacion;
    window.mostrarAdopcionesAdmin = mostrarAdopcionesAdmin;
    window.eliminarAdopcion = eliminarAdopcion;
    window.verDetalleAdopcion = verDetalleAdopcion;
    window.ejecutarEliminacionAdopcion = ejecutarEliminacionAdopcion;
    window.editarAdopcion = editarAdopcion;
    window.cerrarModalEdit = cerrarModalEdit;
    window.actualizarAdopcion = actualizarAdopcion;
    window.abrirRequisitos = abrirRequisitos;
    window.cerrarRequisitos = cerrarRequisitos;
    window.verDetalleAdopcionPublico = verDetalleAdopcionPublico;
    window.cerrarDetalleAdopcion = cerrarDetalleAdopcion;
    window.abrirReservaLegal = abrirReservaLegal;
    window.cerrarReservaLegal = cerrarReservaLegal;
    window.abrirMarcoLegal = abrirMarcoLegal;
    window.cerrarMarcoLegal = cerrarMarcoLegal;
    window.cambiarTabMarcoLegal = cambiarTabMarcoLegal;
    window.abrirFaq = abrirFaq;
    window.cerrarFaq = cerrarFaq;
    window.aceptarCookies = aceptarCookies;
    window.abrirSeguimiento = abrirSeguimiento;
    window.cerrarSeguimiento = cerrarSeguimiento;
    window.buscarSeguimiento = buscarSeguimiento;
    window.reiniciarSeguimiento = reiniciarSeguimiento;
    window.showToast = showToast;
    window.toggleAccordion = toggleAccordion;
}

function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'check-circle' : 'alert-circle';
    const iconColor = type === 'success' ? '#10b981' : '#ef4444';

    toast.innerHTML = `
        <div class="toast-icon"><i data-lucide="${icon}" style="color: ${iconColor};"></i></div>
        <div class="toast-message">${message}</div>
    `;

    container.appendChild(toast);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
        toast.style.animation = 'toastOut 0.5s cubic-bezier(0.23, 1, 0.32, 1) forwards';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}


exposedFunctions();

// --- FUNCIONES LEGALES Y COOKIES ---
function abrirReservaLegal() {
    const modal = document.getElementById("modal-reserva-legal");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarReservaLegal() {
    const modal = document.getElementById("modal-reserva-legal");
    if (modal) modal.style.display = "none";
}

function abrirMarcoLegal() {
    const modal = document.getElementById("modal-marco-legal");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarMarcoLegal() {
    const modal = document.getElementById("modal-marco-legal");
    if (modal) modal.style.display = "none";
}

function abrirFaq() {
    const modal = document.getElementById("modal-faq");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarFaq() {
    const modal = document.getElementById("modal-faq");
    if (modal) modal.style.display = "none";
}

function cambiarTabMarcoLegal(index) {
    const tabs = document.querySelectorAll(".marco-legal-tab-btn");
    const panes = document.querySelectorAll(".marco-legal-pane");
    
    tabs.forEach(tab => tab.classList.remove("active"));
    panes.forEach(pane => pane.classList.remove("active"));
    
    if (tabs[index]) tabs[index].classList.add("active");
    if (panes[index]) panes[index].classList.add("active");
    
    if (window.lucide) lucide.createIcons();
}


function aceptarCookies() {
    const banner = document.getElementById("cookie-banner");
    if (banner) {
        banner.classList.remove("active");
        localStorage.setItem("cookiesAceptadas", "true");
    }
}

// Inicializar banner de cookies
window.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById("cookie-banner");
    if (banner && !localStorage.getItem("cookiesAceptadas")) {
        setTimeout(() => {
            banner.classList.add("active");
            if (window.lucide) lucide.createIcons();
        }, 2000);
    }
});


// --- FUNCIONES DE CÁMARA ---
async function openCamera() {
    const modal = document.getElementById("camera-modal");
    const video = document.getElementById("video");
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        video.srcObject = stream;
        window.currentStream = stream;
        modal.style.display = "flex";
    } catch (err) {
        alert("Error al acceder a la cámara.");
    }
}

function closeCamera() {
    if (window.currentStream) {
        window.currentStream.getTracks().forEach(track => track.stop());
    }
    document.getElementById("camera-modal").style.display = "none";
}

function takeSnapshot() {
    const video = document.getElementById("video");
    const canvas = document.getElementById("canvas");
    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convertir a JPEG con compresión de calidad 0.7 para reducir el tamaño
    const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
    showPreview(dataUrl);
    closeCamera();
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 10 * 1024 * 1024) {
            alert("La imagen es demasiado grande. Por favor sube una menor a 10MB.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                const max_size = 1200;
                if (width > height) {
                    if (width > max_size) {
                        height *= max_size / width;
                        width = max_size;
                    }
                } else {
                    if (height > max_size) {
                        width *= max_size / height;
                        height = max_size;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Convertir a JPEG comprimido a calidad 0.7
                const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
                showPreview(compressedDataUrl);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function showPreview(src) {
    capturedImage = src;
    document.getElementById("preview-img").src = src;
    document.getElementById("preview-container").style.display = "block";
    document.querySelector(".upload-placeholder").style.display = "none";
    document.getElementById("remove-img").style.display = "inline-block";
}

function removeImage() {
    capturedImage = null;
    document.getElementById("preview-container").style.display = "none";
    document.querySelector(".upload-placeholder").style.display = "flex";
    document.getElementById("remove-img").style.display = "none";
    document.getElementById("imagen").value = "";
}

// --- FUNCIONES ADOPCIÓN ---
function handleFileSelectAdopcion(event) {
    const file = event.target.files[0];
    if (file) {
        // Validar tamaño máximo antes de comprimir (ej: 10MB para evitar cuelgues)
        if (file.size > 10 * 1024 * 1024) {
            alert("La imagen es demasiado grande. Por favor sube una menor a 10MB.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                // Crear un canvas para redimensionar la imagen
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // Redimensionar si es muy grande (max 1200px)
                const max_size = 1200;
                if (width > height) {
                    if (width > max_size) {
                        height *= max_size / width;
                        width = max_size;
                    }
                } else {
                    if (height > max_size) {
                        width *= max_size / height;
                        height = max_size;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Convertir a Base64 con compresión (calidad 0.7)
                capturedImageAdopcion = canvas.toDataURL('image/jpeg', 0.7);
                
                document.getElementById("preview-img-adopcion").src = capturedImageAdopcion;
                document.getElementById("preview-container-adopcion").style.display = "block";
                const placeholder = document.querySelector("#form-adopcion .upload-placeholder");
                if (placeholder) placeholder.style.display = "none";
                const removeBtn = document.getElementById("remove-img-adopcion");
                if (removeBtn) removeBtn.style.display = "inline-block";
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function removeImageAdopcion() {
    capturedImageAdopcion = null;
    document.getElementById("preview-container-adopcion").style.display = "none";
    document.querySelector("#form-adopcion .upload-placeholder").style.display = "flex";
    document.getElementById("remove-img-adopcion").style.display = "none";
    document.getElementById("imagen-adopcion").value = "";
}

async function guardarAdopcion() {
    const nombre = document.getElementById("nombre-pet").value;
    const edad = document.getElementById("edad-pet").value;
    const raza = document.getElementById("raza-pet") ? document.getElementById("raza-pet").value : "";
    const caracteristicas = document.getElementById("caracteristicas-pet").value;

    if (!nombre || !edad || !caracteristicas || !capturedImageAdopcion) {
        alert("Completa todos los datos y sube una foto.");
        return;
    }

    try {
        await addDoc(collection(db, "adopciones"), {
            nombre,
            edad,
            raza: raza || "Desconocida",
            caracteristicas,
            imagen: capturedImageAdopcion,
            fecha: new Date().toLocaleString(),
            timestamp: Date.now()
        });

        const modal = document.getElementById("modal-success-adopcion");
        if (modal) modal.style.display = "flex";
        else alert("¡Mascota publicada con éxito!");
        
        limpiarFormularioAdopcion();
    } catch (e) {
        console.error("Error al publicar:", e);
        if (e.message.includes("too large")) {
            alert("Error: La imagen es demasiado pesada para la base de datos incluso tras comprimirla. Intenta con otra foto más pequeña.");
        } else {
            alert("Error al publicar mascota: " + e.message);
        }
    }
}

function limpiarFormularioAdopcion() {
    document.getElementById("nombre-pet").value = "";
    document.getElementById("edad-pet").value = "";
    if (document.getElementById("raza-pet")) document.getElementById("raza-pet").value = "";
    document.getElementById("caracteristicas-pet").value = "";
    removeImageAdopcion();
}

function renderAdopcionesCards(container, docs) {
    container.innerHTML = "";
    if (!docs.length) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding: 40px;">No hay animalitos publicados aún.</div>`;
        return;
    }

    const sorted = [...docs].sort((a, b) => (b.data().timestamp || 0) - (a.data().timestamp || 0));
    let html = "";
    sorted.forEach((docSnap) => {
        const data = docSnap.data();
        const id = docSnap.id;
        const nombre = data.nombre || "Sin nombre";
        const edad = data.edad || "Edad no especificada";
        const raza = data.raza || "Desconocida";
        const caracteristicas = data.caracteristicas || "";
        const imagen = data.imagen || "images/adopcion_hero.png";

        html += `
        <div class="selection-card adoption-card" onclick="verDetalleAdopcionPublico('${id}')">
            <div class="card-image">
                <img src="${imagen}" alt="${nombre}">
            </div>
            <div class="card-info">
                <span class="pet-detail-badge" style="margin-bottom: 10px; font-size: 0.7rem; padding: 4px 10px;">${edad} | ${raza}</span>
                <h3>${nombre}</h3>
                <p style="margin-top: 10px;">${caracteristicas}</p>
                <div class="card-footer">
                    <span>ADOPTAR AHORA</span>
                    <i data-lucide="arrow-right"></i>
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html;
    if (window.lucide) lucide.createIcons();
}

let adopcionesUnsubscribe = null;

function mostrarAdopciones() {
    const container = document.getElementById("lista-adopciones");
    if (!container) return;

    if (adopcionesUnsubscribe) {
        adopcionesUnsubscribe();
        adopcionesUnsubscribe = null;
    }

    adopcionesUnsubscribe = onSnapshot(collection(db, "adopciones"), (snapshot) => {
        renderAdopcionesCards(container, snapshot.docs);
    }, (error) => {
        console.error("Error cargando adopciones:", error);
        const msg = error.code === "permission-denied"
            ? "Firebase bloqueó la lectura de adopciones (permisos de Firestore)."
            : "No se pudieron cargar las adopciones en este momento.";
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <p style="color: #ef4444; font-weight: 700; margin-bottom: 16px;">${msg}</p>
                <button class="btn-outline" onclick="mostrarAdopciones()" style="margin: 0 auto;">Reintentar</button>
            </div>`;
    });
}

// --- FIREBASE: DENUNCIAS ---
async function guardarDenuncia() {
    const municipio = document.getElementById("municipio").value;
    const descripcion = document.getElementById("descripcion").value;
    const telefono = document.getElementById("telefono") ? document.getElementById("telefono").value : "";
    
    // Elegir el link según el modo (Auto o Manual)
    let finalLocation = document.getElementById("ubicacion-link").value;

    if (!municipio || !descripcion || !capturedImage || !finalLocation) {
        alert("Completa todos los campos obligatorios, incluyendo la ubicación.");
        return;
    }
    
    const trackingCode = generarCodigoSeguimiento();
    
    try {
        await addDoc(collection(db, "denuncias"), {
            fecha: new Date().toLocaleString(),
            timestamp: Date.now(),
            municipio,
            descripcion,
            telefono: telefono || "No proporcionado",
            ubicacion: finalLocation,
            imagen: capturedImage,
            estado: "Pendiente",
            trackingCode: trackingCode,
            detalleSeguimiento: "Tu reporte ha sido recibido correctamente. El equipo de POFOMA y Zoonosis revisará la evidencia y procederá según la Ley 700."
        });
        
        // Mostrar código en el modal de éxito
        const codeDisplay = document.getElementById("display-tracking-code");
        if (codeDisplay) codeDisplay.innerText = trackingCode;

        const modal = document.getElementById("modal-success");
        if (modal) modal.style.display = "flex";
        else alert("¡Denuncia enviada con éxito! Tu código es: " + trackingCode);

        limpiarFormulario();
    } catch (e) {
        console.error("Error al guardar: ", e);
        alert("Error al enviar denuncia: " + e.message);
        limpiarFormulario();
    }
}

function generarCodigoSeguimiento() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
        if (i === 4) code += '-';
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

async function buscarSeguimiento() {
    const input = document.getElementById("input-seguimiento");
    const resultCard = document.getElementById("tracking-result");
    const btn = document.querySelector(".search-box button");
    
    const code = input.value.trim().toUpperCase();
    if (!code) return;

    btn.innerHTML = '<i class="spin" data-lucide="loader"></i>';
    if (window.lucide) lucide.createIcons();

    try {
        const q = query(collection(db, "denuncias"), where("trackingCode", "==", code));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            alert("No se encontró ninguna denuncia con ese código. Verifica que esté bien escrito.");
            resultCard.style.display = "none";
        } else {
            const data = querySnapshot.docs[0].data();
            
            document.getElementById("track-status").innerText = data.estado;
            document.getElementById("track-municipio").innerText = data.municipio;
            document.getElementById("track-fecha").innerText = data.fecha;
            document.getElementById("track-detalle").innerText = data.detalleSeguimiento || "Sin detalles adicionales aún.";
            
            // Colores por estado
            const badge = document.getElementById("track-status");
            badge.style.background = data.estado === 'Atendido' ? '#10b981' : '#ff5f00';
            badge.style.color = 'white';

            resultCard.style.display = "block";
        }
    } catch (e) {
        console.error("Error al buscar:", e);
        alert("Ocurrió un error al buscar el caso.");
    } finally {
        btn.innerHTML = '<i data-lucide="search"></i> Consultar';
        if (window.lucide) lucide.createIcons();
    }
}

function abrirSeguimiento() {
    const modal = document.getElementById("modal-seguimiento");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarSeguimiento() {
    const modal = document.getElementById("modal-seguimiento");
    if (modal) modal.style.display = "none";
}


function reiniciarSeguimiento() {
    const input = document.getElementById("input-seguimiento");
    const resultCard = document.getElementById("tracking-result");
    if (input) input.value = "";
    if (resultCard) resultCard.style.display = "none";
}

function switchLocationMode(mode) {
    const autoPanel = document.getElementById("location-auto-panel");
    const manualPanel = document.getElementById("location-manual-panel");
    const tabAuto = document.getElementById("tab-auto");
    const tabManual = document.getElementById("tab-manual");

    if (mode === 'auto') {
        autoPanel.style.display = "block";
        manualPanel.style.display = "none";
        tabAuto.classList.add("active");
        tabManual.classList.remove("active");
    } else {
        autoPanel.style.display = "none";
        manualPanel.style.display = "block";
        tabAuto.classList.remove("active");
        tabManual.classList.add("active");
        
        // Inicializar o refrescar el mapa
        if (!map) {
            initMap();
        } else {
            setTimeout(() => map.invalidateSize(), 200);
        }
    }
}

async function verDetalleAdopcionPublico(id) {
    const docRef = doc(db, "adopciones", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        document.getElementById("det-nombre").innerText = d.nombre;
        document.getElementById("det-edad").innerText = `Edad: ${d.edad} | Raza: ${d.raza || "Desconocida"}`;
        document.getElementById("det-desc").innerText = d.caracteristicas;
        document.getElementById("det-imagen").src = d.imagen;
        
        document.getElementById("modal-detalle-adopcion").style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarDetalleAdopcion() {
    document.getElementById("modal-detalle-adopcion").style.display = "none";
}

function initMap() {
    if (map) return;

    console.log("Inicializando Mapa...");
    // Centrado en El Alto, Bolivia
    map = L.map('map').setView([-16.51, -68.20], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        if (marker) {
            marker.setLatLng(e.latlng);
        } else {
            marker = L.marker(e.latlng).addTo(map);
        }
        
        const link = `https://www.google.com/maps?q=${lat},${lng}`;
        document.getElementById("ubicacion-link").value = link;
        console.log("ubicacion manual fijada:", link);
    });

    // Forzar renderizado correcto
    setTimeout(() => map.invalidateSize(), 300);
}

async function obtenerUbicacion() {
    const btn = document.getElementById("btn-location");
    const status = document.getElementById("location-status");

    if (!navigator.geolocation) {
        alert("Tu navegador no soporta geolocalización.");
        return;
    }

    btn.innerHTML = '<i data-lucide="loader" class="spin"></i> Calibrando GPS de Alta Precisión...';
    if (window.lucide) lucide.createIcons();
    
    status.style.display = "block";
    status.innerHTML = "Iniciando sensores GPS...";

    let bestPosition = null;
    let watchId = null;
    let timerId = null;

    const options = {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
    };

    const finalizer = () => {
        if (watchId !== null) {
            navigator.geolocation.clearWatch(watchId);
            watchId = null;
        }
        if (timerId !== null) {
            clearTimeout(timerId);
            timerId = null;
        }
        
        if (bestPosition) {
            const lat = bestPosition.coords.latitude;
            const lon = bestPosition.coords.longitude;
            const accuracy = Math.round(bestPosition.coords.accuracy);
            
            const link = `https://www.google.com/maps?q=${lat},${lon}`;
            document.getElementById("ubicacion-link").value = link;
            
            btn.innerHTML = '<i data-lucide="check-circle"></i> Ubicación Lista';
            btn.classList.add('btn-location-success');
            status.innerHTML = `✓ Ubicación capturada con éxito (Precisión: ±${accuracy}m)`;
            if (window.lucide) lucide.createIcons();
        } else {
            alert("No se logró obtener una lectura estable. Intenta de nuevo en un lugar más despejado.");
            btn.innerHTML = '<i data-lucide="map-pin"></i> Reintentar';
            if (window.lucide) lucide.createIcons();
        }
    };

    // Usar watchPosition para "calentar" el GPS y obtener lecturas sucesivas
    watchId = navigator.geolocation.watchPosition((position) => {
        const currentAccuracy = position.coords.accuracy;
        status.innerHTML = `Calibrando... Precisión actual: ±${Math.round(currentAccuracy)}m`;

        if (!bestPosition || currentAccuracy < bestPosition.coords.accuracy) {
            bestPosition = position;
        }

        // Si ya tenemos una precisión excelente (< 10 metros), paramos de inmediato
        if (currentAccuracy < 10) {
            finalizer();
        }
    }, (error) => {
        console.error("Error GPS:", error);
        // Solo alertar si no hemos conseguido ninguna lectura previa
        if (!bestPosition) {
            let msg = "Error al obtener ubicación.";
            if (error.code === 1) msg = "Por favor, activa el GPS y permite el acceso en tu navegador.";
            if (error.code === 3) msg = "Tiempo de espera agotado. Sal a un lugar abierto para mejor señal.";
            alert(msg);
            finalizer();
        }
    }, options);

    // Dar máximo 8 segundos para calibrar la mejor señal posible
    timerId = setTimeout(() => {
        if (watchId !== null) finalizer();
    }, 8000);
}

function limpiarFormulario() {
    const safeSet = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };

    safeSet("municipio", "");
    safeSet("descripcion", "");
    safeSet("telefono", "");
    safeSet("ubicacion-link", "");
    safeSet("ubicacion-manual", "");
    safeSet("imagen", ""); // Limpiar el input de archivo

    // Limpiar estados visuales de ubicacion
    const status = document.getElementById("location-status");
    if (status) status.style.display = "none";

    const btnLoc = document.getElementById("btn-location");
    if (btnLoc) btnLoc.innerHTML = '<i data-lucide="navigation"></i> Obtener ubicacion Actual';

    // Limpieza total de imagen y restauración de la interfaz
    capturedImage = null;
    const preview = document.getElementById("preview-container");
    const previewImg = document.getElementById("preview-img");
    const placeholder = document.querySelector(".upload-placeholder");
    const removeBtn = document.getElementById("remove-img");
    
    if (previewImg) previewImg.src = ""; 
    if (preview) preview.style.display = "none";
    if (placeholder) placeholder.style.display = "flex"; // Volver a mostrar el cuadro de carga
    if (removeBtn) removeBtn.style.display = "none"; // Ocultar el botón de eliminar
    
    // Limpiar marcador del mapa si existe
    if (marker && map) {
        map.removeLayer(marker);
        marker = null;
    }

    switchLocationMode('auto');
    if (window.lucide) lucide.createIcons();
}

// --- FIREBASE: ADMIN PANEL ---
function mostrarDenuncias() {
    const tabla = document.getElementById("tabla");
    if (!tabla) return;

    const q = query(collection(db, "denuncias"), orderBy("timestamp", "desc"));
    
    onSnapshot(q, (snapshot) => {
        tabla.innerHTML = "";
        snapshot.forEach((doc) => {
            const d = doc.data();
            const id = doc.id;
            const statusClass = d.estado.toLowerCase();
            
            tabla.innerHTML += `
            <tr>
                <td><span class="badge-municipio" style="background: rgba(255, 95, 0, 0.05); color: var(--accent-primary); padding: 5px 10px; border-radius: 8px; font-weight: 700; font-size: 0.8rem;">${d.trackingCode || 'N/A'}</span></td>
                <td>${d.fecha}</td>
                <td><span class="badge-municipio">${d.municipio}</span></td>
                <td><span class="status-badge ${statusClass}">${d.estado}</span></td>
                <td class="table-actions">
                    <button class="btn-action view" onclick="verDetalle('${id}')">
                        <i data-lucide="eye"></i>
                    </button>
                    <button class="btn-action approve" onclick="atender('${id}')">
                        <i data-lucide="check-circle"></i>
                    </button>
                    <button class="btn-action delete" onclick="eliminar('${id}')">
                        <i data-lucide="trash-2"></i>
                    </button>
                </td>
            </tr>`;
        });
        if (window.lucide) lucide.createIcons();
    });
}

async function atender(id) {
    try {
        await updateDoc(doc(db, "denuncias", id), { estado: "Atendido" });
    } catch (e) { alert("Error al actualizar."); }
}

let deleteId = null;

function eliminar(id) {
    console.log("Iniciando eliminación para ID:", id);
    deleteId = id;
    const modal = document.getElementById("modal-confirm");
    
    if (modal) {
        modal.style.display = "flex";
        modal.style.zIndex = "9999"; 
        
        const btnConfirm = document.getElementById("btn-confirm-delete");
        if (btnConfirm) {
            btnConfirm.innerHTML = "Eliminar";
            btnConfirm.onclick = (e) => {
                e.preventDefault();
                ejecutarEliminacion();
            };
        }
    }
}

async function ejecutarEliminacion() {
    if (!deleteId) return;
    const idParaEliminar = deleteId;
    
    try {
        await deleteDoc(doc(db, "denuncias", idParaEliminar));
        cerrarConfirmar();
        const modal = document.getElementById("modal-delete-success");
        if (modal) {
            document.getElementById("delete-success-text").innerText = "La denuncia ha sido eliminada con éxito.";
            modal.style.display = "flex";
        } else alert("¡Denuncia eliminada con éxito!");
    } catch (e) {
        console.error("Error al eliminar:", e);
        alert("Hubo un problema al eliminar la denuncia.");
    }
}

function cerrarConfirmar() {
    const modal = document.getElementById("modal-confirm");
    if (modal) modal.style.display = "none";
    deleteId = null;
}

async function verDetalle(id) {
    const docRef = doc(db, "denuncias", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        const descEl = document.getElementById("modalDescripcion");
        if (descEl) descEl.innerText = d.descripcion;
        
        const telEl = document.getElementById("modalTelefono");
        if (telEl) telEl.innerText = d.telefono || "No proporcionado";
        
        // Crear botón de ubicacion en lugar de texto
        const ubicacionContainer = document.getElementById("modalUbicacion");
        if (ubicacionContainer) {
            if (d.ubicacion) {
                ubicacionContainer.innerHTML = `
                    <a href="${d.ubicacion}" target="_blank" class="btn-outline" style="text-decoration: none; display: inline-flex; width: auto; margin-top: 5px;">
                        <i data-lucide="map-pin" style="margin-right: 8px;"></i> Ver ubicacion Exacta
                    </a>`;
                if (window.lucide) lucide.createIcons();
            } else {
                ubicacionContainer.innerText = "No proporcionada";
            }
        }

        const imgEl = document.getElementById("modalImagen");
        if (imgEl) imgEl.src = d.imagen;

        // --- SECCIÓN SEGUIMIENTO ADMIN ---
        const trackingCodeEl = document.getElementById("admin-track-code");
        if (trackingCodeEl) trackingCodeEl.innerText = d.trackingCode || 'No generado';
        
        const trackingDetailEl = document.getElementById("admin-track-detail");
        if (trackingDetailEl) trackingDetailEl.value = d.detalleSeguimiento || '';
        
        const updateBtn = document.getElementById("btn-update-tracking");
        if (updateBtn) {
            updateBtn.onclick = () => actualizarSeguimientoAdmin(id);
        }

        const modalEl = document.getElementById("modal");
        if (modalEl) modalEl.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    } else {
        alert("No se encontró la denuncia.");
    }
}

async function actualizarSeguimientoAdmin(id) {
    const detail = document.getElementById("admin-track-detail").value;
    const btn = document.getElementById("btn-update-tracking");
    
    if (!btn) return;
    btn.innerHTML = '<i class="spin" data-lucide="loader"></i> Guardando...';
    if (window.lucide) lucide.createIcons();

    try {
        await updateDoc(doc(db, "denuncias", id), {
            detalleSeguimiento: detail
        });
        showToast("Seguimiento actualizado correctamente. El usuario podrá verlo con su código.");
    } catch (e) {
        console.error(e);
        showToast("Error al actualizar seguimiento.", "error");
    } finally {
        btn.innerHTML = '<i data-lucide="save"></i> Guardar Seguimiento';
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

// --- FIREBASE: AUTENTICACIÓN ---
function showAuthWarning(message) {
    const modal = document.getElementById("modal-warning");
    if (modal) {
        document.getElementById("modal-warning-text").innerText = message;
        modal.style.display = "flex";
    } else {
        alert(message);
    }
}

function getRegisterErrorMessage(error) {
    const code = error && error.code ? error.code : "";
    const messages = {
        "auth/email-already-in-use": "Ese usuario ya está registrado. Inicia sesión con tu cuenta o usa otro nombre de usuario.",
        "auth/weak-password": "La contraseña es muy débil. Debe tener al menos 6 caracteres.",
        "auth/invalid-email": "El usuario o correo no es válido. Evita espacios y caracteres especiales.",
        "auth/operation-not-allowed": "El registro con usuario y contraseña no está habilitado en Firebase.",
        "auth/network-request-failed": "Error de conexión. Verifica tu internet e intenta nuevamente."
    };
    return messages[code] || ("No se pudo crear la cuenta: " + (error && error.message ? error.message : "Error desconocido."));
}

async function register() {
    const userVal = document.getElementById('reg-user').value.trim();
    const pass = document.getElementById('reg-pass').value;

    if (!userVal || !pass) {
        showAuthWarning("Ingresa un usuario y contraseña para registrarte.");
        return;
    }

    if (pass.length < 6) {
        showAuthWarning("La contraseña debe tener al menos 6 caracteres.");
        return;
    }

    if (!userVal.includes('@') && /\s/.test(userVal)) {
        showAuthWarning("El nombre de usuario no debe contener espacios.");
        return;
    }

    const email = (userVal.includes('@') ? userVal : userVal + "@animalhelp.com").toLowerCase();
    const regBtn = document.querySelector('#register-form .btn-primary');
    if (regBtn) regBtn.disabled = true;

    try {
        await createUserWithEmailAndPassword(auth, email, pass);
        window.location.href = 'admin.html';
    } catch (e) {
        const msg = getRegisterErrorMessage(e);
        const modal = document.getElementById("modal-error");
        if (modal) {
            document.getElementById("modal-error-title").innerText = "Error al Registrar";
            document.getElementById("modal-error-text").innerText = msg;
            modal.style.display = "flex";
        } else {
            alert(msg);
        }
    } finally {
        if (regBtn) regBtn.disabled = false;
    }
}

async function login() {
    const userVal = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value;

    if (!userVal || !pass) {
        showAuthWarning("Por favor, ingresa tu usuario y contraseña.");
        return;
    }

    const email = (userVal.includes('@') ? userVal : userVal + "@animalhelp.com").toLowerCase();

    try {
        await signInWithEmailAndPassword(auth, email, pass);
        window.location.href = 'admin.html';
    } catch (e) { 
        console.error(e);
        const modal = document.getElementById("modal-error");
        if (modal) {
            document.getElementById("modal-error-title").innerText = "Acceso Denegado";
            document.getElementById("modal-error-text").innerText = "Credenciales incorrectas o usuario no autorizado.";
            modal.style.display = "flex";
        } else alert("Acceso denegado: " + e.message);
    }
}

function cerrarWarning() {
    const modal = document.getElementById("modal-warning");
    if (modal) modal.style.display = "none";
}

function cerrarError() {
    const modal = document.getElementById("modal-error");
    if (modal) modal.style.display = "none";
}

async function logout() {
    try {
        await signOut(auth);
        window.location.href = 'login.html';
    } catch (e) { 
        window.location.href = 'login.html';
    }
}

function ampliarImagen() {
    const src = document.getElementById("modalImagen").src;
    if (src) {
        document.getElementById("img-zoom").src = src;
        document.getElementById("modal-zoom").style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarZoom() {
    document.getElementById("modal-zoom").style.display = "none";
}

// Exponer funciones al objeto window para los onclick de HTML
function cerrarSuccess() {
    const modal = document.getElementById("modal-success");
    if (modal) modal.style.display = "none";
}

function cerrarSuccessAdopcion() {
    const modal = document.getElementById("modal-success-adopcion");
    if (modal) modal.style.display = "none";
}

function abrirRequisitos() {
    const modal = document.getElementById("modal-requisitos");
    if (modal) modal.style.display = "flex";
}

function cerrarRequisitos() {
    const modal = document.getElementById("modal-requisitos");
    if (modal) modal.style.display = "none";
}

// Chequeo de sesión y redirecciones
onAuthStateChanged(auth, (user) => {
    // Si no estamos en el navegador, salir
    if (typeof window === 'undefined') return;

    const path = window.location.pathname || "";
    console.log("Cambio de estado Auth. Usuario:", user ? user.email : "Ninguno", "Ruta:", path);
    
    // REDIRECCIONES DE SEGURIDAD
    if (path.indexOf('admin.html') !== -1 && !user) {
        window.location.href = 'login.html';
        return;
    }
    if (path.indexOf('login.html') !== -1 && user) {
        window.location.href = 'admin.html';
        return;
    }

    // CARGA DE DATOS SEGÚN PÁGINA
    if (user && path.indexOf('admin.html') !== -1) {
        mostrarDenuncias();
        // Forzar exposición para asegurar que los botones funcionen
        window.mostrarAdopcionesAdmin = mostrarAdopcionesAdmin;
    }
});

// Cargar vistas públicas apenas esté listo el DOM
function initPublicSections() {
    if (document.getElementById("lista-adopciones")) {
        mostrarAdopciones();
    }
    if (document.getElementById("stat-total") || document.getElementById("count-adopciones")) {
        actualizarEstadisticas();
    }
}

if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initPublicSections);
} else {
    initPublicSections();
}

// --- ESTADÍSTICAS EN TIEMPO REAL ---
function actualizarEstadisticas() {
    const totalEl = document.getElementById("stat-total");
    const atendidosEl = document.getElementById("stat-atendidos");
    const countAdopcionesEl = document.getElementById("count-adopciones");

    // Listener para denuncias
    if (totalEl && atendidosEl) {
        onSnapshot(collection(db, "denuncias"), (snapshot) => {
            let total = snapshot.size;
            let atendidos = 0;
            snapshot.forEach((doc) => {
                if (doc.data().estado === "Atendido") atendidos++;
            });
            totalEl.innerText = total;
            atendidosEl.innerText = atendidos;
        }, (error) => {
            console.error("Error cargando estadísticas de denuncias:", error);
        });
    }

    // Listener para adopciones
    if (countAdopcionesEl) {
        onSnapshot(collection(db, "adopciones"), (snapshot) => {
            countAdopcionesEl.innerText = snapshot.size;
        }, (error) => {
            console.error("Error cargando contador de adopciones:", error);
        });
    }
}


// --- GESTIÓN DE ADOPCIONES PARA ADMIN ---
function mostrarAdopcionesAdmin() {
    const container = document.getElementById("lista-adopciones-admin");
    if (!container) return;

    onSnapshot(collection(db, "adopciones"), (snapshot) => {
        container.innerHTML = "";
        if (snapshot.empty) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding: 40px;">No hay animalitos publicados.</div>`;
            return;
        }

        const sorted = [...snapshot.docs].sort((a, b) => (b.data().timestamp || 0) - (a.data().timestamp || 0));
        sorted.forEach((doc) => {
            const d = doc.data();
            const id = doc.id;
            
            container.innerHTML += `
            <div class="selection-card adoption-card admin-card">
                <div class="card-image" style="height: 180px;">
                    <img src="${d.imagen || '../images/adopcion_hero.png'}" alt="${d.nombre || 'Mascota'}">
                </div>
                <div class="card-info" style="padding: 25px;">
                    <span class="pet-detail-badge" style="font-size: 0.6rem; padding: 3px 8px; margin-bottom: 10px;">${d.edad || ''}</span>
                    <h3 style="font-size: 1.3rem; margin-bottom: 10px;">${d.nombre || 'Sin nombre'}</h3>
                    <div style="display: flex; gap: 8px; margin-top: 20px;">
                        <button class="btn-action view" onclick="editarAdopcion('${id}')" style="flex: 1; border-radius: 12px; height: 38px; color: var(--accent-secondary); border-color: var(--accent-secondary);">
                            <i data-lucide="edit-3"></i> Editar
                        </button>
                        <button class="btn-action delete" onclick="eliminarAdopcion('${id}')" style="flex: 1; border-radius: 12px; height: 38px;">
                            <i data-lucide="trash-2"></i> Borrar
                        </button>
                    </div>
                </div>
            </div>`;
        });
        if (window.lucide) lucide.createIcons();
    }, (error) => {
        console.error("Error cargando adopciones admin:", error);
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: #ef4444; padding: 40px;">Error al cargar adopciones (${error.code || error.message}).</div>`;
    });
}

async function editarAdopcion(id) {
    const docRef = doc(db, "adopciones", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        document.getElementById("edit-id-pet").value = id;
        document.getElementById("edit-nombre-pet").value = d.nombre;
        document.getElementById("edit-edad-pet").value = d.edad;
        document.getElementById("edit-caracteristicas-pet").value = d.caracteristicas;
        document.getElementById("modal-edit-adopcion").style.display = "flex";
    }
}

function cerrarModalEdit() {
    document.getElementById("modal-edit-adopcion").style.display = "none";
}

async function actualizarAdopcion() {
    const id = document.getElementById("edit-id-pet").value;
    const nombre = document.getElementById("edit-nombre-pet").value;
    const edad = document.getElementById("edit-edad-pet").value;
    const caracteristicas = document.getElementById("edit-caracteristicas-pet").value;

    if (!nombre || !edad || !caracteristicas) {
        alert("Completa todos los campos.");
        return;
    }

    try {
        await updateDoc(doc(db, "adopciones", id), {
            nombre,
            edad,
            caracteristicas
        });
        cerrarModalEdit();
        alert("¡Publicación actualizada con éxito!");
    } catch (e) {
        console.error("Error al actualizar:", e);
        alert("Error al actualizar.");
    }
}

let deleteAdopcionId = null;

function eliminarAdopcion(id) {
    deleteAdopcionId = id;
    const modal = document.getElementById("modal-confirm");
    if (modal) {
        modal.style.display = "flex";
        const btnConfirm = document.getElementById("btn-confirm-delete");
        if (btnConfirm) {
            btnConfirm.onclick = () => ejecutarEliminacionAdopcion();
        }
    }
}

async function ejecutarEliminacionAdopcion() {
    if (!deleteAdopcionId) return;
    try {
        await deleteDoc(doc(db, "adopciones", deleteAdopcionId));
        cerrarConfirmar();
        const modal = document.getElementById("modal-delete-success");
        if (modal) {
            document.getElementById("delete-success-text").innerText = "La publicación de adopción ha sido eliminada.";
            modal.style.display = "flex";
        } else alert("Publicación eliminada correctamente.");
    } catch (e) {
        alert("Error al eliminar.");
    }
}

async function verDetalleAdopcion(id) {
    const docRef = doc(db, "adopciones", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        
        // Adaptar el modal existente para denuncias para mostrar adopción
        const title = document.querySelector("#modal h2");
        if (title) title.innerText = "Detalle de Adopción";

        const descEl = document.getElementById("modalDescripcion");
        if (descEl) descEl.innerText = d.caracteristicas;
        
        const locContainer = document.getElementById("modalUbicacion");
        if (locContainer) {
            locContainer.innerHTML = `<p style="color: var(--accent-secondary); font-weight: 700;">Edad: ${d.edad}</p>`;
        }

        const imgEl = document.getElementById("modalImagen");
        if (imgEl) imgEl.src = d.imagen;
        
        const modalEl = document.getElementById("modal");
        if (modalEl) modalEl.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarDeleteSuccess() {
    const modal = document.getElementById('modal-delete-success');
    if (modal) modal.style.display = 'none';
}

// --- FUNCIONES FAQ (ACORDEÓN) ---
function toggleAccordion(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    
    // Opcional: Cerrar otros items al abrir uno nuevo
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
    });

    if (!isActive) {
        item.classList.add('active');
    }
}
