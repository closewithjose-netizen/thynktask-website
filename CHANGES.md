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

## Segunda pasada: la home era muy larga

Feedback del usuario al ver el rediseno: demasiada informacion en la landing,
y cansaba hacer scroll hasta el footer, que es donde estaban el telefono y el
email. El problema de fondo no era el contenido, era la ruta a la accion.

### El telefono subio al header

`.header-cta` con el numero y el CTA, en las 7 paginas, asi que el contacto se
alcanza sin hacer scroll. A 375px el numero se queda visible y "Book a call"
pasa al menu, porque los cuatro elementos no caben en una linea. El wordmark
lleva `white-space:nowrap`: sin eso se partia en dos lineas y duplicaba el alto
del header sticky.

### La home se acorto a la mitad

| | Antes (sitio en vivo) | Ahora |
|---|---|---|
| Alto a 1280px | 5204px | 2639px |
| Pantallas de scroll | 5.8 | 2.9 |
| Donde esta el telefono | pantalla 5.8 | pantalla 0 |

**No se borro nada, se movio todo a `services.html`:**

| Lo que se movio | Detalle |
|---|---|
| Las 6 tarjetas de "why" | con su seccion entera |
| El FAQ (6 preguntas) | **y el `FAQPage` schema con el**, que es obligatorio: ese markup tiene que vivir en la pagina cuyo contenido describe |
| "How it works" (6 pasos) | sin schema que mover: el proceso no llevaba `HowTo` |

La home enlaza a los tres desde el cierre (`services.html#how-it-works`,
`services.html#faq`, `services.html`). Ningun enlace ni ancla quedo roto,
verificado.

La home quedo en: hero, franja de ciudades, "Who we work with", Tahiri, cierre.

### Contraste entre secciones

Los fondos alternan y ya no hay dos iguales seguidas.

- Home: warm → franja blanca → warm → blanco → **banda ink** → footer warm
- Services: warm → blanco → **pale** → blanco → warm → blanco → **banda ink**

La banda ink (`#1F1B16`) es la unica zona oscura. Navy sigue descartado.

**Regla de color nueva:** sobre la banda ink el texto dorado es el gold
brillante `#F2C14E` (10.2:1). `--gold-ink` ahi da 3.58:1 y no se usa. Esta
anotado en el CSS.

### Referencias que se miraron

A peticion del usuario, antes de rediseñar. Provider `curated-design` de
Alexandria, shelf "minimal".

- **Santal** (santalarch.com): hairlines como estructura, una idea por pantalla.
- **Tinloof** (tinloof.com): el contacto en un panel fijo, no en el footer.
  De ahi sale el header con telefono.

Patrones, nada visual copiado.

### Pendiente que esto deja

`services.html` quedo en 6.4 pantallas a 1280px, mas larga de lo que era la
home original. Recibio tres secciones. Es una pagina de detalle y quien entra
ahi busca detalle, pero es justo la candidata natural para la **Fase 2** de
`SEO.md`: partirla en una pagina por servicio, con `services.html` de indice.
Eso arregla el largo y de paso hace que cada servicio pueda rankear por su
propio termino.

---

## Tercera pasada: services partida por servicio

`services.html` llevaba los cinco servicios en una URL, asi que ninguno podia
rankear por su termino, y la pagina habia llegado a 6.4 pantallas.

### Cinco paginas nuevas

494&ndash;576 palabras cada una. Cada una con `Service`, `BreadcrumbList` y su
propio `FAQPage` de 3 preguntas especificas, mas enlaces a las hermanas y de
vuelta al indice.

El texto que ya existia se conserva literal como la lista "what this covers";
lo demas es prosa nueva. **Tahiri no la ha revisado.**

Generadas desde una plantilla con el header y el footer sacados del HTML
existente, para que las 12 paginas no puedan desincronizarse.

### Lo que cambio alrededor

- `services.html` es ahora el indice: cinco tarjetas enlazadas
- El catalogo de ofertas de `services.html` **y** de `index.html` apunta cada
  oferta a su pagina
- `sitemap.xml`: de 5 a 10 URLs

### El largo: se arreglo a medias

El indice solo bajo de **6.4 a 5.9 pantallas**. Medido seccion por seccion, no
hay una culpable: son ocho secciones de 0.5 a 0.9 pantallas. El bulto no eran
las descripciones de servicio (esas si se fueron), son las cuatro secciones
compartidas de detras:

| Seccion | Pantallas |
|---|---|
| Included with every file | 0.70 |
| How it works | 0.76 |
| Why agents work with us | 0.90 |
| Frequently asked questions | 0.77 |

Bajarla de verdad pide mover una de esas a otra pagina, que es una decision de
contenido y no se tomo. Candidatas: "Why agents work with ThynkTask" a
`about.html` (deja services en ~5.0, pero about queda con dos rejillas de
valores), o el FAQ a una `faq.html` propia (~5.1, y suma una pagina
indexable).

Contexto: la queja del usuario era la **landing**, que esta en 2.9 pantallas.
A services nadie llega por accidente.

---

## Cuarta pasada: "Why agents work with ThynkTask" a About

La tercera pasada dejo el indice de servicios en 5.9 pantallas porque el peso
estaba en las cuatro secciones compartidas, no en los servicios. Esta mueve la
mas alta de las cuatro.

**Por que a About y no a otra parte:** esa seccion habla del negocio, no de los
servicios. En About cierra el recorrido natural de la pagina: quien es ella
(la historia), como trabaja ("What you can expect"), y que consigues con eso
("Why agents work with ThynkTask").

Va en fondo pale, lo que ademas separa visualmente las dos rejillas de valores
que de otro modo quedarian pegadas.

| | Antes | Ahora |
|---|---|---|
| `services.html` | 5.9 pantallas | **5.1** |
| `about.html` | 2.6 pantallas | 3.4 |

Desde el cierre de `services.html` sale un enlace a `about.html#why`, asi que
la seccion sigue alcanzable desde donde vivia. Nada se borro y no llevaba
structured data que mover.

### Recorrido de fondos, despues de las cuatro pasadas

Ninguna pagina tiene dos secciones seguidas del mismo fondo.

- **Home**: warm, franja blanca, warm, blanco, banda ink, footer warm
- **Services**: warm, blanco, pale, warm, blanco, banda ink
- **About**: warm, blanco, pale, banda ink
- **Paginas de servicio**: warm, warm, blanco, banda ink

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
