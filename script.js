/* =========================================================
   LEVION GROUP — script.js
   ========================================================= */

/* =========================================================
   1) CONFIGURACIÓN DE EMAILJS   ⚠️ COMPLETAR ⚠️
   ---------------------------------------------------------
   El formulario envía el mail con EmailJS (plan gratis).
   Pasos (una sola vez):
     1. Crear cuenta en https://www.emailjs.com  (gratis)
     2. Add New Service (Gmail, Outlook, etc.)  -> copiar el SERVICE ID
     3. Email Templates -> crear un template     -> copiar el TEMPLATE ID
        En el template usá estas variables: {{nombre}} {{email}} {{telefono}} {{mensaje}}
     4. Account -> General -> copiar la PUBLIC KEY 
     5. Pegar los 3 valores acá abajo.
   Mientras estén en blanco, el formulario muestra un aviso y
   NO intenta enviar (así no da error en producción).git status
--------------------------------------------------------- */
const EMAILJS_PUBLIC_KEY      = "_hdRt6GtVz9dabU_x";   // ej: "aBcD1234efGh..."
const EMAILJS_SERVICE_ID      = "service_j0fimm9";   // ej: "service_xxxxxxx"
const EMAILJS_TEMPLATE_ID     = "template_osbetg9";  // comercial@leviongroup.com
const EMAILJS_TEMPLATE_ID_2   = "template_74762bs";  // operaciones@leviongroup.com

/* =========================================================
   2) MENÚ MOBILE
--------------------------------------------------------- */
(function () {
    const btn = document.getElementById("menu-btn");
    const nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;

    btn.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("mobile-nav-open");
        btn.setAttribute("aria-expanded", String(isOpen));
    });

    // Cerrar el menú al tocar un link
    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("mobile-nav-open");
            btn.setAttribute("aria-expanded", "false");
        });
    });
})();

/* =========================================================
   3) AÑO DINÁMICO EN EL FOOTER
--------------------------------------------------------- */
(function () {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
})();

/* =========================================================
   4) ANIMACIÓN DE APARICIÓN AL HACER SCROLL
--------------------------------------------------------- */
(function () {
    const items = document.querySelectorAll(".reveal");
    if (!items.length || !("IntersectionObserver" in window)) {
        items.forEach(function (el) { el.classList.add("is-visible"); });
        return;
    }
    const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    items.forEach(function (el) { obs.observe(el); });
})();

/* =========================================================
   5) FORMULARIO DE CONTACTO (EmailJS)
--------------------------------------------------------- */
(function () {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    function setStatus(type, msg) {
        if (!statusEl) return;
        statusEl.className = type;          // "loading" | "ok" | "error" | ""
        statusEl.textContent = msg;
    }

    const isConfigured =
        EMAILJS_PUBLIC_KEY  && !EMAILJS_PUBLIC_KEY.startsWith("TU_") &&
        EMAILJS_SERVICE_ID  && !EMAILJS_SERVICE_ID.startsWith("TU_") &&
        EMAILJS_TEMPLATE_ID && !EMAILJS_TEMPLATE_ID.startsWith("TU_");

    // Inicializa EmailJS si ya está configurado y el SDK cargó
    if (isConfigured && window.emailjs) {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!isConfigured) {
            setStatus("error", "El formulario todavía no está conectado. Falta cargar las claves de EmailJS en script.js.");
            return;
        }
        if (!window.emailjs) {
            setStatus("error", "No se pudo cargar EmailJS. Revisá tu conexión e intentá de nuevo.");
            return;
        }

        submitBtn.disabled = true;
        setStatus("loading", "Enviando consulta…");

        // Envía a ambos templates (comercial y operaciones) simultáneamente
        Promise.all([
            emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form),
            emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID_2, form)
        ])
            .then(function () {
                setStatus("ok", "¡Listo! Recibimos tu consulta. Te contactamos a la brevedad.");
                form.reset();
            })
            .catch(function (err) {
                console.error("EmailJS error:", err);
                setStatus("error", "Hubo un problema al enviar. Escribinos por WhatsApp o probá de nuevo.");
            })
            .finally(function () {
                submitBtn.disabled = false;
            });
    });
})();
