# LEEME — Gabriel Salas Web

Portfolio personal interactivo de **Gabriel Salas** diseñado desde cero con la skill `ruva-web-pro` (modo **Agente local**).

---

## 1. Estructura de archivos

- `index.html`, `lucidez.html`, `sistemico.html`, `creativo.html` — Sitio unificado en GitHub Pages: portada enfocada en diagnóstico **Lucidez** (USD 80), Paso 01 **Lucidez**, Paso 02 **Sistémico** (post-diagnóstico) y archivo **Creativo** (nodos del cuerpo, música, experimentos, historia y Cómica y Saludable).
- `css/styles.css` — Sistema de diseño completo con tokens en `:root` para **Modo Noche** (por defecto) y **Modo Día** (`html[data-theme="light"]`), responsive móvil primero y soporte de `prefers-reduced-motion`.
- `js/main.js` — Cimientos seguros (`no-js`/`js`, `safe()`), Lenis conectado a ScrollTrigger, máquina de estados de proximidad con histéresis en escritorio, encuadre móvil por zona, toggle **Día / Noche** persistente, selector bilingüe **ES / EN** con detección automática por IP al ingresar (`api.country.is` en HTTP/HTTPS + fallback a `navigator.language` y preferencia guardada en `localStorage` `gs-lang`), barra fija en celular y firma de portada.
- `vendor/` — Librerías fijadas sin `@latest`: `gsap.min.js` **3.13.0**, `ScrollTrigger.min.js` **3.13.0**, `SplitText.min.js` **3.13.0**, `lenis.min.js` **1.3.11**.
- `fonts/` — Tipografía oficial **Satoshi** (`Regular`, `Medium`, `Bold`, `Black`).
- `img/` — Avatares transparentes optimizados a WebP en 420 px, 640 px y 1100 px (`idle`, `cabeza`, `voz`, `pecho`, `piernas`), portadas de proyectos (`01.webp` Garumar y `02.webp` Jibril en 1920×1080), `favicon.svg`, `apple-touch-icon.png` (180×180) y `og-imagen.jpg` (1200×630). `favicon.ico` (32×32) vive en la raíz.
- `robots.txt`, `sitemap.xml`, `.well-known/security.txt`, `.gitattributes` y `.nojekyll` — Reglas de indexación, contacto de seguridad (RFC 9116) y consistencia LF para hashes SRI.
- `direccion-de-arte.html` — Hoja de muestra de la Etapa 2 (no se sube como página principal; podés borrarla o ignorarla al publicar).
- `materiales/` — Recursos fuente originales (no hace falta desplegarlos en producción si querés mantener el repo liviano, aunque no estorban).

---

## 2. Dirección de arte aprobada (valores técnicos)

- **Dirección:** *Espacio vivo sin traje* (modo oscuro por defecto con interruptor a modo día).
- **Paleta y contrastes WCAG AA verificados:**
  - `--brand`: `#7400DF` (violeta oficial extraído de `LOGO.svg`)
  - `--cta`: `#7400DF` / `--cta-ink`: `#FFFFFF` (**7.48:1**)
  - `--cta-hover`: `#8A24EB` sobre oscuro (**5.94:1**) y `#5B00B0` sobre claro (**10.14:1**)
  - `--brand-on-dark`: `#C291FF` sobre `#0B0B0E` / `#15151B` (**7.61:1**; `#7400DF` puro sobre negro daba 2.63:1 y se reservó solo para botones, puntos activos y superficies)
  - Modo noche: `--bg: #0B0B0E`, `--surface: #15151B`, `--ink: #F4F3EF` (**17.70:1**), `--muted: #A9A6B5` (**8.24:1**)
  - Modo día: `--bg: #F4F3EF`, `--surface: #ECEAE3`, `--ink: #0D0D10` (**17.48:1**), `--muted: #52505A` (**7.13:1**), `--brand-text: #7400DF` (**6.74:1**)
- **Tipografía:** `Satoshi` (400, 500, 700, 900) servida desde `fonts/`.
- **Personalidad de movimiento:** *Directa, fluida y humana.*
  - `M.ease`: `power3.out` (`cubic-bezier(.25,1,.5,1)`)
  - `M.easeIO`: `power2.inOut` (`cubic-bezier(.65,0,.35,1)`)
  - `M.pop`: `back.out(1.15)` (`cubic-bezier(.34,1.3,.64,1)`)
  - `M.dur`: `0.78 s`, `M.stagger`: `0.065 s`, `M.dist`: `24 px`, `M.lerp`: `0.085`
- **Firma de portada:** trazado continuo del isotipo modular + subida limpia del titular `HOLA, SOY GABI` detrás del avatar recortado + trazo conector escalonado que aterriza sobre el botón `Hablemos por WhatsApp`.
- **Acción única y número:** `+54 9 11 2386-9607` (`wa.me/5491123869607`) con mensajes prellenados por ubicación y nodo.

---

## 3. Origen de los datos reales (revisado el 9 de diciembre de 2026)

- Identidad visual, paleta `#7400DF`, logos en curvas y fuentes Satoshi: `materiales/logo/`, `materiales/fuentes/` y `BRIEF-ETAPA-1.md`.
- 5 avatares transparentes (`1.png` a `5.png`) normalizados al mismo encuadre visual: `materiales/avatar/`.
- Historia personal (*desde el barro*, 8 años en radio y agencias de diseño, streaming, mesas estratégicas internacionales, *ser más uno mismo*) y copy directo en primera persona (secciones 0–8 y los 13 mensajes diferenciados de WhatsApp): actualización directa de Gabriel Salas del 9 de diciembre de 2026.
- Selector bilingüe **ES / EN** (`#langToggle`) con diccionario completo en `js/main.js` y detección automática por IP de ingreso (países hispanohablantes → español; resto → inglés, respetando elección manual previa en `localStorage` `gs-lang`): pedido de Gabriel Salas del 9 de diciembre de 2026.
- Oferta personalizada (charlas de marketing/IA agéntica, Gemini, ChatGPT, Claude, webs a medida), confirmación del WhatsApp `+54 9 11 2386-9607` y modo oscuro por defecto: confirmación directa de Gabriel Salas del 8 de diciembre de 2026.
- Enlaces reales integrados y unificados en GitHub Pages: **Lucidez** (`/lucidez`), **Sistémico** (`/sistemico`), proyecto web `https://garumar.com` (en nodo **01 · Cabeza** y **Trabajos reales**), experimentación sonora `https://soundcloud.com/jibril-arg` (**Trabajos reales**), portfolio completo en Behance `https://www.behance.net/gabisalasok`, botón flotante fijo de WhatsApp abajo a la derecha y redes oficiales (**Instagram** y **YouTube**) en el footer común.

---

## 4. Por validar (decisiones tomadas por diseño y arquitectura)

- En el menú superior se usa la marca compacta (isotipo + *Gabriel Salas*, sin el lema *Diseño y Sistemas*) para mantener lectura nítida en celular; el lema completo queda en el footer.
- Sobre negro las etiquetas y enlaces usan `#C291FF` en lugar de `#7400DF` directo para cumplir contraste AA legible.
- La experiencia de prueba y confianza se unificó en una sola sección (`#respaldo`) junto con un único marcador de testimonio para evitar bloques vacíos.
- Se mantuvo un único objetivo directo a WhatsApp sin formulario de contacto, ocultando la barra fija del celular al llegar a `#contacto`.
- La URL canónica y de Open Graph apunta a `https://gabisalasok.github.io/gabriel-salas-web/` (actualizar en `index.html` si en el futuro conectás un dominio propio).

---

## 5. Pendientes antes de publicar versión definitiva

Cada punto pendiente está marcado en amarillo dentro de `index.html` para que nada pase por alto:
1. `[TESTIMONIO REAL DE CLIENTE]` (en **Recorrido real**).
2. Opcional: una pista corta en `.mp3`/`.ogg` para el nodo **03 · Voz** (hoy reproduce estado silencioso por defecto y enlaza a `soundcloud.com/jibril-arg`), y la URL definitiva del repo en GitHub Pages (`canonical` / `og:url`).

---

## 6. Dónde vive y cómo seguir editando en vivo

- **URL pública:** `https://gabisalasok.github.io/gabriel-salas-web/`
- **Repositorio público en GitHub:** `https://github.com/gabisalasok/gabriel-salas-web` (rama `main`, carpeta raíz `/`, HTTPS con SSL automático de GitHub Pages).
- **Fecha de primera publicación:** 10 de diciembre de 2026.
- **Qué queda afuera por `.gitignore` (no se sube):** `revision/`, `revision-muestra/`, `materiales/`, `direccion-de-arte.html` y `BRIEF-ETAPA-1.md`.
- **Cómo actualizar después sin bajar el sitio:**
  1. Editá los archivos en `E:\DESKA\Gabriel Salas Web` (cada sección en `index.html` está delimitada con `<!-- ===== INICIO ... ===== -->` y `<!-- ===== FIN ... ===== -->`).
  2. Si modificás `css/styles.css` o `js/main.js`, subí el `?v=20261230d` en los 4 HTML y recalculá el hash `integrity="sha384-..."` para ese archivo.
  3. Hacés `git add .`, `git commit` y `git push origin main` — GitHub Pages reconstruye y actualiza la web online solo en ~30 a 60 segundos mientras la anterior sigue funcionando.

## 7. Capa de seguridad y rendimiento aplicada

- **Content Security Policy (CSP):** `<meta http-equiv="Content-Security-Policy">` estricta sin `'unsafe-inline'` ni `'unsafe-eval'` (`script-src 'self'` + hashes SHA-256 del script guardia y `dataLayer` de GTM `GTM-T6MJB48R` + orígenes de `googletagmanager.com`/`google-analytics.com`, `style-src 'self'`, `connect-src 'self' https://api.country.is` y endpoints de Google Analytics/GTM, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`).
- **Integridad de subrecursos (SRI):** `integrity="sha384-..."` en `css/styles.css`, los 4 scripts de `vendor/` y `js/main.js` (protegido contra saltos CRLF mediante `.gitattributes`).
- **Control de origen y enlaces externos:** `meta referrer` (`strict-origin-when-cross-origin`) y `rel="noopener noreferrer"` en los enlaces salientes; detección IP con `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, timeout y validación de formato ISO.
- **Límites propios de GitHub Pages (por diseño):** GitHub Pages incluye HTTPS/HSTS (`max-age=31556952`) y `robots.txt`/`security.txt`; cabeceras HTTP exclusivas de servidor como `X-Frame-Options` / `frame-ancestors`, `X-Content-Type-Options: nosniff` o `Permissions-Policy` requieren proxy o CDN propio delante de un dominio personalizado.

## 8. Estadísticas guardadas (Lighthouse en vivo — 12 de diciembre de 2026)

Medido directamente contra `https://gabisalasok.github.io/gabriel-salas-web/`:

| Métrica | Celular (Antes) | Celular (Después) | Escritorio (Antes) | Escritorio (Después) |
|---|---|---|---|---|
| **Performance** | 99 | **99** | 100 | **100** |
| **Accessibility** | 100 | **100** | 100 | **100** |
| **Best Practices** | 100 | **100** | 100 | **100** |
| **SEO** | 100 | **100** | 100 | **100** |
| **Agentic Browsing** | 50 | **100** (+50) | 50 | **100** (+50) |
| FCP / LCP / TBT / CLS | 1.4 s / 1.6 s / 0 ms / 0 | 1.5 s / 1.8 s / 0 ms / 0 | 0.3 s / 0.4 s / 0 ms / 0 | 0.4 s / 0.4 s / 0 ms / 0 |
| Pesos de imagen excedentes (`image-delivery-insight`) | 147 KiB | **14 KiB** (-90%) | 351 KiB | **22 KiB** (-94%) |
| `csp-xss` (riesgo Alto) | Sin CSP | **Resuelto (CSP estricta)** | Sin CSP | **Resuelto (CSP estricta)** |
| `valid-source-maps` (`lenis.min.js.map`) | Error 404 | **Resuelto** | Error 404 | **Resuelto** |
| `label-content-name-mismatch` y `agent-accessibility-tree` | Fallaban (0) | **Resueltos** | Fallaban (0) | **Resueltos** |
