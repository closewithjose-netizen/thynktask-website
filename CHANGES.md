# Que cambio respecto al sitio en vivo

Manifiesto por archivo, para aplicar el rediseno sobre el repo de GitHub sin
tener que comparar a ojo. Baseline: thynktask.com el 30 de noviembre de 2026.

**Texto editorial perdido: cero.** Verificado comparando la prosa de las 6
paginas (quitando tags, normalizando entidades y comillas) contra el HTML
original crudo. Lo unico que cambio en el texto es lo que se amplio a
proposito, listado abajo.

---

## Cambios globales (los 6 archivos)

| Cambio | Por que |
|---|---|
| `assets/styles.css` reescrito entero | Paleta gold/Georgia. Ver `README.md` |
| Google Fonts eliminado (`<link>` + 2 `preconnect`) | Georgia es fuente de sistema |
| `<link rel="canonical">` agregado | www y `/pagina` vs `/pagina.html` servian 200 las dos |
| `og:url`, `og:site_name`, `og:locale`, `twitter:card` agregados | Faltaban |
| Footer: `<h2>` → `<p class="footer-head">` | Eran 4 h2 por pagina compitiendo con los del contenido |
| Footer: tagline agregada bajo el wordmark | Igual que el footer del email |
| Clase `btn-signal` → `btn-gold`; `btn-dark` conservada | Nombre acorde a la paleta |
| `section-dark` → `cta-band` sobre gold pale | El navy se retiro |
| `aria-current="page"` escrito en el HTML | El JS lo calculaba mal (ver abajo) |

**Nota sobre `aria-current`:** el `site.js` viejo comparaba
`location.pathname.split('/').pop()` contra `href="services.html"`. El host
sirve `/services` sin extension, asi que nunca coincidia y el item activo
nunca se marcaba. Ahora va en el HTML y el JS normaliza la extension como
respaldo.

---

## Por archivo

### `index.html`
- Title acortado (quedaba cerca del corte en SERP)
- JSON-LD: era un `ProfessionalService` suelto; ahora `@graph` con
  `ProfessionalService` (+`@id`, `url`, `priceRange`, `hasOfferCatalog`,
  8 ciudades como `City`), `WebSite` y **`FAQPage`**
- `addressLocality: "Hampton Roads"` **eliminado** — es region, no ciudad
- FAQ: 6a pregunta agregada (costo), y enlaces internos dentro de 3 respuestas
- Hero: barra de progreso + "Step 4 of 6" agregados al file card, como el email
- Franja de area: "Newport News" ahora enlaza a su pagina

### `services.html`
- **No tenia JSON-LD.** Ahora `Service` + `OfferCatalog` (5 servicios con
  descripcion) + `BreadcrumbList`
- Title: "& Pricing" agregado (la pagina ya hablaba de pricing)
- Seccion nueva "Working in a specific city?" con las 8 ciudades — Newport
  News enlazada, las otras 7 en gris hasta que existan
- Panel nuevo "Where your file stands, always"
- ~402 → ~780 palabras

### `about.html`
- **No tenia JSON-LD.** Ahora `Person` (+`@id` referenciado desde el
  `ProfessionalService` de la home) + `AboutPage` + `BreadcrumbList`
- El parrafo de cierre ("If you're closing steadily...") movido a un `.panel`
  con enlace a contacto. Texto intacto

### `contact.html`
- **No tenia JSON-LD.** Ahora `ContactPage` + `ContactPoint` con horario
- `_next` del formulario: `thank-you.html` → `https://thynktask.com/thank-you.html`
  (FormSubmit espera URL absoluta)
- Panel nuevo "What happens next"
- Resto del formulario sin tocar: mismos campos, mismo honeypot, mismo endpoint

### `transaction-coordinator-newport-news-va.html`
La que mas cambio.
- **No tenia JSON-LD.** Ahora `Service` + **`FAQPage`** (4 preguntas) +
  `BreadcrumbList`
- **336 → ~1.100 palabras.** Era la unica pagina local y la mas delgada
- Agregado: barrios (City Center at Oyster Point, Hidenwood, Riverside junto a
  los que ya estaban), como funciona el cierre por settlement en Virginia,
  panel sobre Fort Eustis y financiamiento VA, seccion "How it starts",
  FAQ propio, enlaces a services y about
- Los 2 parrafos originales se conservan y se ampliaron, no se reemplazaron

### `thank-you.html`
- `noindex` conservado, `follow` agregado
- "Need us sooner?" separado a un `.panel`; mismo texto
- Boton "See services" agregado

### `404.html`
No estaba en la carpeta local, solo en el repo. Seguia con la paleta vieja y
cargaba Google Fonts.
- Rediseñada con los mismos tokens que el resto
- `noindex` conservado, `follow` agregado
- Lista de destinos utiles + panel de contacto, en vez de solo un boton

---

## Archivos nuevos

| Archivo | |
|---|---|
| `sitemap.xml` | 5 paginas indexables. `thank-you.html` excluido a proposito |
| `robots.txt` | Reescrito: ahora apunta al sitemap y excluye `/thank-you.html` |
| `assets/favicon.svg` | Reemplazado: el viejo era navy + Arial |
| `SEO.md`, `README.md`, `CHANGES.md` | Documentacion |

---

## Sobre el repo

Confirmado al clonar `closewithjose-netizen/thynktask-website`:

- Son archivos `.html` planos. **No hay build, ni plantillas, ni partials**,
  asi que los archivos entran tal cual.
- La rama por defecto es `main`, y `main` es **byte por byte identico** a lo
  que sirve thynktask.com hoy. Es decir: **un push a `main` publica**.
- El trabajo esta en la rama `redesign/gold-georgia`, commiteada en local.
  **Nada empujado, `main` sin tocar.**

### Archivos del repo que NO se tocaron

| Archivo | |
|---|---|
| `CNAME` | contiene `thynktask.com`. Borrarlo tumba el dominio |
| `.assetsignore` | config de despliegue |

### `README.md`

El repo ya tenia uno. Se conservo su contenido (lista de paginas, instrucciones
del headshot) y se le agrego la seccion de diseño, los tokens y el apartado de
despliegue. Solo se reemplazaron 3 lineas, todas por quedar desactualizadas.

Una de ellas decia "Hosted with GitHub Pages". No la reemplace por otra
afirmacion porque las señales se contradicen: el sitio responde a traves de
Cloudflare (`server: cloudflare`, y `/services` resuelve sin `.html`), pero el
repo tambien trae `CNAME`, que es la convencion de GitHub Pages, y
`.assetsignore`, que es de Cloudflare Workers Assets. El README ahora describe
lo observable y avisa de confirmarlo antes de tocar config de hosting.

Importa para `SEO.md`: la recomendacion 3.1 (redirect 301 de www) se configura
en un lado o en el otro segun cual sea.
