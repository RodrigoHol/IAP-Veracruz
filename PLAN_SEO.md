# Plan de Posicionamiento SEO — `https://iapveracruz.edu.mx`

Hoja de ruta con las pautas técnicas, institucionales y de contenido para posicionar el portal oficial del **Instituto de Administración Pública del Estado de Veracruz, A.C.** (`https://iapveracruz.edu.mx`) en los primeros resultados de Google y otros buscadores.

---

## 1. Propósito y Mapa de Palabras Clave Objetivo

El dominio **`.edu.mx`** otorga por sí solo una alta autoridad institucional frente a sitios `.com` o redes sociales. El objetivo es consolidar esa ventaja asociando sin ambigüedad la marca, la sigla y la oferta académica del IAP Veracruz con `https://iapveracruz.edu.mx`.

| Nivel | Búsquedas objetivo | Meta realista | Factor decisivo |
| :--- | :--- | :--- | :--- |
| **Nivel 1 — Marca exacta** | `IAP Veracruz`, `Instituto de Administración Pública de Veracruz`, `Instituto de Administración Pública del Estado de Veracruz` | **#1 nacional** | Indexación en Search Console + `Schema.org` + dominio `.edu.mx` |
| **Nivel 2 — Sigla y búsqueda geolocalizada** | `IAP`, `IAP Xalapa`, `Instituto de Administración Pública` | **#1 en Xalapa y Veracruz** | Ficha de Google Maps (Google Business Profile) + consistencia NAP |
| **Nivel 3 — Oferta académica** | `Maestría en Administración Pública Veracruz`, `Maestría en Administración Pública Xalapa`, `Doctorado en Administración Pública Veracruz`, `Diplomados administración pública Veracruz`, `Microcredenciales servicio público` | **Top 3 en Veracruz** | Metadatos por ruta + contenido semántico + enlaces institucionales |

---

## 2. Fase 1 — SEO Técnico en nuestro Código *(rama `develop` → `main`)*

Acciones implementables directamente en el repositorio antes de la siguiente subida a Hostinger:

- [x] **Crear `public/robots.txt`** permitiendo el rastreo completo y declarando el mapa del sitio:
  ```txt
  User-agent: *
  Allow: /

  Sitemap: https://iapveracruz.edu.mx/sitemap.xml
  ```
- [x] **Crear `public/sitemap.xml`** con las 9 rutas públicas canónicas del sitio (actualizadas al `2026-12-16`):
  - `https://iapveracruz.edu.mx/`
  - `https://iapveracruz.edu.mx/conocenos`
  - `https://iapveracruz.edu.mx/profesionalizacion`
  - `https://iapveracruz.edu.mx/profesionalizacion/doctorado`
  - `https://iapveracruz.edu.mx/profesionalizacion/maestrias`
  - `https://iapveracruz.edu.mx/profesionalizacion/diplomados`
  - `https://iapveracruz.edu.mx/profesionalizacion/microcredenciales`
  - `https://iapveracruz.edu.mx/acervo`
  - `https://iapveracruz.edu.mx/contacto`
- [x] **Metadatos dinámicos y Canonical por ruta (`src/router/index.js` y `index.html`):**
  - Además de actualizar `document.title` en `router.afterEach`, actualizar dinámicamente `<meta name="description">` y `<link rel="canonical" href="https://iapveracruz.edu.mx/...">` según cada vista y programa.
- [x] **Datos estructurados JSON-LD (`Schema.org`):**
  - Integrar `EducationalOrganization` en `index.html` con:
    - `name`: `"Instituto de Administración Pública del Estado de Veracruz, A.C."`
    - `alternateName`: `["IAP Veracruz", "IAP"]`
    - `url`: `"https://iapveracruz.edu.mx/"`
    - `foundingDate`: `"1973"`
    - `telephone`: `"+52-228-237-0893"`
    - `address`: Colmerillo No. 3, Nuevo Xalapa, CP `91097`, Xalapa-Enríquez, Veracruz, México.
    - `sameAs`: enlaces oficiales a Instagram, Facebook, TikTok y YouTube.
  - Integrar `EducationalOccupationalProgram` / `Course` en las fichas de **Maestría en Administración Pública** y **Doctorado en Administración Pública**.
- [x] **Etiquetas Open Graph y Twitter Cards (`index.html`):**
  - Configurar `og:type`, `og:title`, `og:description`, `og:url`, `og:locale="es_MX"` y `og:image` (`1200×630`) para que al compartir cualquier enlace en WhatsApp, Facebook o LinkedIn se muestre una tarjeta institucional limpia.
- [x] **Evolución recomendada (v1.1) — Pre-renderizado estático (*Prerendering / SSG*):**
  - Compilar HTML estático por cada ruta durante `npm run build` para que Google y WhatsApp reciban desde el primer milisegundo el `<h1>`, `<title>`, descripción y contenido real sin esperar a que se ejecute JavaScript (y evitar respuestas tipo *Soft 404* en rutas inexistentes).
- [x] **Auditoría Fase 5 — Corrección de raíz (`/`), `WebPage` JSON-LD e IndexNow:**
  - Corregido `public/.htaccess` para servir explícitamente `index.html` con **HTTP `200 OK`** en la raíz (`/`) y consolidar `/index.html` hacia `/` (`301`).
  - Integrado esquema `WebPage` en `/` (`src/utils/seo.js`), refuerzo de marca en el eyebrow del Hero (`IAP Veracruz · Servicio público`), descripción optimizada de portada y limpieza de `og:url` en `404.html`.
  - Implementado **IndexNow** (`public/7a1737c4e9b24f81a6d03e5f8c91b4e2.txt`, `src/utils/indexnow.js`, `npm run seo:indexnow` y paso automático post-despliegue en `.github/workflows/deploy-hostinger.yml`).

---

## 2.1 Hallazgos de la Auditoría Técnica (Fase 5 — Diciembre 2026)

Durante la auditoría en producción sobre `https://iapveracruz.edu.mx` se detectaron los factores exactos que explicaban por qué **Google mostraba `/conocenos` en lugar de `/`**, y por qué **Bing, DuckDuckGo, Yahoo, Ecosia y Brave no indexaban el portal**:

1. **Causa raíz crítica — La portada `/` respondía `HTTP/1.1 404 Not Found` con `noindex`:**
   - En `public/.htaccess`, `RewriteCond %{REQUEST_FILENAME} -f` es falso para `/` (directorio raíz) y la regla `^(.+)$` no coincide con cadena vacía, por lo que las peticiones a `/` caían en el catch-all `RewriteRule ^ - [R=404,L]` y devolvían `404.html` (`<meta name="robots" content="noindex, follow" />` y `<title>Página no encontrada | IAP Veracruz</title>`).
   - Para usuarios con JavaScript habilitado, Vue Router montaba la portada sobre el `404.html` ocultando el error visualmente; sin embargo, Googlebot, Bingbot, DuckDuckGo, Yahoo, Ecosia, Brave y las vistas previas de redes sociales recibían **HTTP 404 + `noindex`**.
   - **Impacto directo:** Google descartaba `/` y posicionaba `/conocenos` (que sí respondía `200 OK`); el resto de buscadores desechaba el dominio completo al encontrar `404` + `noindex` en la página principal.
   - **Solución aplicada:** Regla `RewriteRule ^$ index.html [L]` en `public/.htaccess` antes del catch-all 404, además de redirección `301` desde `/index.html` condicionada por `THE_REQUEST`.
2. **Desfase entre despliegue de `main` y cambios de la Fase 4 (`/acervo`):**
   - En producción, `/acervo` devolvía `404` mientras `/biblioteca` seguía devolviendo `200` porque las Fases 1–4 permanecían en `develop` pendientes de fusión y despliegue a `main`.
3. **Ausencia de notificación proactiva a buscadores alternativos:**
   - Sin alta en **Bing Webmaster Tools** ni envío vía **IndexNow**, motores basados en el índice de Bing (**DuckDuckGo**, **Yahoo**, **Ecosia**, **Copilot**) y buscadores independientes (**Brave Search**) dependen exclusivamente de descubrimiento pasivo por enlaces externos, el cual fallaba al recibir `404` en `/`.

### Lista de verificación tras fusionar y desplegar `main` *(estado al 2026-12-17)*

- [x] **Despliegue automático `main` → Hostinger operativo:** workflow `.github/workflows/deploy-hostinger.yml` ejecutado con éxito. *(Nota operativa: el secreto `FTP_SERVER` debe usar la IP FTP directa de Hostinger sin `ftp://`, evitando el dominio detrás del CDN `hcdn`.)*
- [x] **Verificación HTTP en vivo confirmada (`2026-12-17`):**
  - `https://iapveracruz.edu.mx/` responde **`200 OK`** (`robots: index, follow`, `canonical` a `/`, título oficial y JSON-LD `WebPage`).
  - `https://iapveracruz.edu.mx/index.html` redirige con **`301`** hacia `/`.
  - Las 9 rutas públicas canónicas (`/`, `/conocenos`, `/profesionalizacion`, `/profesionalizacion/maestrias`, `/profesionalizacion/doctorado`, `/profesionalizacion/diplomados`, `/profesionalizacion/microcredenciales`, `/acervo`, `/contacto`) responden **`200 OK`**.
  - `https://iapveracruz.edu.mx/biblioteca` redirige con **`301`** hacia `/acervo`.
  - `https://iapveracruz.edu.mx/7a1737c4e9b24f81a6d03e5f8c91b4e2.txt`, `/robots.txt` y `/sitemap.xml` responden **`200 OK`**.
  - Rutas inexistentes responden **`404 Not Found`** real (`noindex, follow`, sin `og:url`).
- [ ] **IndexNow:** confirmar en **GitHub → Actions** que el paso `Notificar URLs a IndexNow` aceptó las 9 URLs (o ejecutar `npm run seo:indexnow` localmente).
- [ ] **Google Search Console:** inspeccionar `https://iapveracruz.edu.mx/` (**Probar URL publicada** → **Solicitar indexación**), solicitar indexación también para `/acervo` y `/profesionalizacion/diplomados`, y reenviar `https://iapveracruz.edu.mx/sitemap.xml` para que Google sustituya `/conocenos` por `/` en los resultados.
- [ ] **Bing Webmaster Tools (`bing.com/webmasters`):** importar la propiedad en 1 clic desde Google Search Console (o integrar la meta etiqueta `msvalidate.01` en `index.html`) y confirmar el envío de `https://iapveracruz.edu.mx/sitemap.xml` (cubre **Bing, DuckDuckGo, Yahoo, Ecosia y Copilot**).
- [ ] **INAP (`inap.mx`) y Brave Search:** solicitar al INAP actualizar el enlace del IAP Veracruz hacia `https://iapveracruz.edu.mx/` para pasar del #2 al #1 en Google y reforzar el descubrimiento orgánico en **Brave Search**.

---

## 3. Fase 2 — Configuración de Dominio e Indexación Directa

Ejecutar en cuanto termine la propagación DNS y `https://iapveracruz.edu.mx` muestre el candado SSL en verde:

- [x] **Consolidar URL canónica única en Hostinger:**
  - Verificado en producción (`2026-12-17`): `http://iapveracruz.edu.mx` y `https://www.iapveracruz.edu.mx` redirigen con código `301` hacia `https://iapveracruz.edu.mx`, `/index.html` redirige `301` a `/`, y el certificado SSL está activo.
- [ ] **Registrar en Google Search Console ([search.google.com/search-console](https://search.google.com/search-console)):**
  - Dar de alta la propiedad de tipo **Dominio** (`iapveracruz.edu.mx`) mediante verificación `TXT` en la zona DNS de Hostinger.
  - Enviar `https://iapveracruz.edu.mx/sitemap.xml` en el apartado **Sitemaps**.
  - Usar **Inspección de URLs → Solicitar indexación** para la portada (`/`), `/conocenos`, `/profesionalizacion`, `/profesionalizacion/maestrias`, `/profesionalizacion/doctorado` y `/contacto`.
- [ ] **Registrar en Bing Webmaster Tools ([bing.com/webmasters](https://www.bing.com/webmasters)):**
  - Importar el sitio en 1 clic desde Google Search Console (cubre búsquedas en Bing, Microsoft Edge, DuckDuckGo y asistentes como Copilot).

---

## 4. Fase 3 — SEO Local en Xalapa y Veracruz *(clave para ganar `"IAP"`)*

Cuando alguien busca una sigla corta como `"IAP"` desde Veracruz o Xalapa, Google prioriza resultados locales vinculados a **Google Maps**:

- [ ] **Reclamar o actualizar el Perfil de Negocio de Google (*Google Business Profile*):**
  - Verificar la ficha en Google Maps ubicada en *Colmerillo No. 3, Nuevo Xalapa, 91097 Xalapa-Enríquez, Veracruz*.
  - Establecer `https://iapveracruz.edu.mx` como **Sitio web** oficial.
- [ ] **Consistencia exacta NAP (*Name, Address, Phone*):**
  - Mantener exactamente el mismo nombre institucional, dirección y teléfono (`228 237 0893`) en Google Maps, en `src/data/site.js`, en el pie de página y en el JSON-LD de `index.html`.
- [ ] **Completar la ficha local:**
  - Seleccionar categoría principal acorde (*Instituto de educación superior* / *Centro de formación*).
  - Subir fotografías reales en buena resolución de la fachada, jardín de acceso, sala de seminarios y aulas.
  - Mantener actualizados los horarios de atención telefónica y presencial.

---

## 5. Fase 4 — Autoridad Institucional y Enlaces Externos (*Backlinks*)

Para Google, un enlace desde un dominio gubernamental o universitario vale mucho más que decenas de directorios comerciales:

- [ ] **Redes sociales oficiales:**
  - Colocar `https://iapveracruz.edu.mx` en la biografía/información de **Facebook**, **Instagram** y **TikTok** (y en **YouTube** / **LinkedIn** cuando se habiliten).
- [ ] **Directorio nacional del INAP (`inap.mx`):**
  - Solicitar la actualización de la ficha del IAP Veracruz en el portal del INAP para que apunte a `https://iapveracruz.edu.mx`.
- [ ] **Convenios y aliados (`.gob.mx` y `.edu.mx`):**
  - Procurar que las páginas de convenios, convocatorias o boletines de dependencias estatales, ayuntamientos, **UV** y **COLVER** enlacen hacia `https://iapveracruz.edu.mx`.
- [ ] **Comunicación institucional cotidiana:**
  - Incluir `https://iapveracruz.edu.mx` en firmas de correos institucionales `@iapveracruz.edu.mx`, comunicados oficiales, lonas/carteles (con QR hacia la ruta específica del programa) y convocatorias en PDF.

---

## 6. Fase 5 — Contenido Semántico, Rendimiento y Seguimiento

Pautas para las siguientes etapas de crecimiento del sitio (Fase 6: *Servicios Especializados*, *Revista Transforma Veracruz*, *Observatorio* y *Recursos de información*):

- [ ] **Jerarquía limpia por página:** un solo `<h1>` descriptivo con las palabras clave principales de la vista y subtítulos ordenados (`<h2>`, `<h3>`).
- [ ] **Texto real rastreable (no solo imágenes):** nunca publicar convocatorias, fechas o descripciones únicamente dentro de un flyer PNG/JPG; acompañar siempre con texto HTML claro.
- [ ] **Atributos `alt` descriptivos:** mantener textos alternativos específicos en cada fotografía nueva (`public/images/`).
- [ ] **Imágenes ligeras y Core Web Vitals:** conservar formatos `.webp` optimizados y dimensiones explícitas (`width`/`height`) para sostener `LCP < 2.5s`, `CLS < 0.1` e `INP < 200ms`.
- [ ] **Revisión mensual en Search Console:** monitorear qué consultas generan impresiones y clics, corregir errores de cobertura/rastreo y solicitar re-indexación cada vez que se publique una nueva sección o convocatoria importante.

---

## 7. Punto de reanudación actual *(Persistencia — 2026-12-17)*

- **Estado en producción (`main` → Hostinger):** Fases 1 a 5 completas, fusionadas y verificadas en vivo sobre `https://iapveracruz.edu.mx/` (incluyendo HTTP `200 OK` en la portada, pre-renderizado de rutas, redirecciones `301`, archivo de verificación de IndexNow y `404` real).
- **Situación observada en Google:** el dominio ya aparece en el puesto #2 debajo de `inap.mx`, pero mostrando `/conocenos` por el `404` histórico que devolvía `/`. Con la raíz ya corregida a `200 OK`, queda pendiente solicitar la re-indexación para que Google promueva `/` y competir por el #1.
- **Siguientes acciones pendientes (en orden exacto al retomar desde laptop):**
  1. **Google Search Console:** inspeccionar `https://iapveracruz.edu.mx/` (**Probar URL publicada** → **Solicitar indexación**), solicitar indexación para `/acervo` y `/profesionalizacion/diplomados`, y reenviar `https://iapveracruz.edu.mx/sitemap.xml`.
  2. **Bing Webmaster Tools:** importar la propiedad desde Google Search Console (o integrar la meta etiqueta `msvalidate.01` en `index.html`) y verificar `sitemap.xml` para habilitar visibilidad en Bing, DuckDuckGo, Yahoo, Ecosia y Copilot.
  3. **Confirmar IndexNow:** revisar el log del paso `Notificar URLs a IndexNow` en GitHub Actions o ejecutar `npm run seo:indexnow` desde la terminal.
  4. **Google Business Profile, redes oficiales e `inap.mx`:** asegurar que todos los perfiles y la ficha del INAP enlacen a `https://iapveracruz.edu.mx/`.
  5. *(Opcional)* **Sincronizar ramas locales:** ejecutar `git checkout main && git pull origin main && git checkout develop && git merge main && git push origin develop` para eliminar el aviso de *"commits behind"* en GitHub.
