# Levion Group — Landing page

Landing page responsive de una sola página, lista para publicar **gratis** en Netlify o Vercel.
Hecha con HTML + Tailwind (pre-compilado, sin dependencias externas) + un poco de JavaScript.

---

## ⚠️ 3 cosas para completar antes de publicar

### 1. Formulario de contacto (EmailJS) — para que te lleguen las consultas por mail
El formulario ya está programado; solo falta conectar tu cuenta (plan **gratis**).

1. Creá una cuenta en https://www.emailjs.com
2. **Email Services → Add New Service** (elegí Gmail u Outlook) → copiá el **SERVICE ID**
3. **Email Templates → Create New Template**. En el cuerpo del mail usá estas variables:
   `{{nombre}}`, `{{email}}`, `{{telefono}}`, `{{mensaje}}` → copiá el **TEMPLATE ID**
4. **Account → General** → copiá la **PUBLIC KEY**
5. Abrí `script.js` y pegá los 3 valores arriba de todo:
   ```js
   const EMAILJS_PUBLIC_KEY  = "tu_public_key";
   const EMAILJS_SERVICE_ID  = "service_xxxxxxx";
   const EMAILJS_TEMPLATE_ID = "template_xxxxxxx";
   ```
> Mientras esos valores estén sin cargar, el formulario avisa que "todavía no está conectado" (no rompe la página). La PUBLIC KEY de EmailJS es segura de dejar en el código: así funciona EmailJS.

### 2. Links de redes sociales
En `index.html`, en el footer, reemplazá los `href="#"` de LinkedIn, Instagram y Facebook por los links reales.

### 3. (Opcional) Fuente original "Regesto Grotesk"
La tipografía de marca es **Regesto Grotesk** (principal) + **Geist Mono** (secundaria).
Geist Mono ya se usa (es libre). Regesto Grotesk **no es libre** y no vino con el proyecto, así que
se está usando **Archivo** (muy similar, libre). Si conseguís los archivos `.woff2` de Regesto:
1. Copialos en la carpeta `fonts/`
2. Descomentá el bloque `@font-face` en `styles.css`
3. En `tailwind.config.js` cambiá `sans: ['Archivo', ...]` por `sans: ['Regesto Grotesk', ...]` y regenerá los estilos (ver más abajo).

---

## 🚀 Cómo publicar gratis

**Opción rápida — Netlify (sin GitHub):**
1. Entrá a https://app.netlify.com/drop
2. Arrastrá la carpeta del proyecto. Listo, queda online con una URL gratis.

**Opción con GitHub (recomendada para actualizar fácil) — Vercel o Netlify:**
1. Subí esta carpeta a un repo de GitHub.
2. En Vercel o Netlify, "Import project" desde ese repo.
3. Framework preset: **None / Other** (es un sitio estático, sin build).
4. Deploy. Cada vez que hagas push, se actualiza solo.

El **dominio propio** (lo único pago) se configura después en la sección *Domains* del panel.

---

## 📁 Archivos

**Necesarios para el sitio (subir siempre):**
- `index.html`, `styles.css`, `script.js`, `tailwind.css`
- Imágenes: `logo-blanco.png`, `logo-color.png`, `isotipo.png`, `fondo_almacen.webp`, `bg-quienes-somos.png`
- Carpeta `fonts/` (por si cargás Regesto Grotesk)

**De configuración (no afectan al sitio, sirven para regenerar estilos):**
- `tailwind.config.js`, `tailwind.input.css`

**De referencia / originales (se pueden borrar para un deploy más liviano):**
- `BocetoVisual.png`, `colores.png`, `tipografía.png`, `LOGOS*.png`, `fondo_almacen.png`,
  `Activación*.png`, `banner (2).png`, y los `Diseño sin título - *.png`.

---

## 🔧 Regenerar los estilos (solo si editás clases de Tailwind en el HTML)

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tailwind.css --minify
```

Si no tocás clases nuevas de Tailwind, no hace falta: `tailwind.css` ya está generado.
