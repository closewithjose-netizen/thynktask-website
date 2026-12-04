# ThynkTask — hallazgos SEO y plan de paginas

Auditoria del sitio en vivo (thynktask.com) hecha el 30 de noviembre de 2026,
junto con el rediseno. Nada de esto esta publicado todavia.

---

## 1. Lo que estaba roto en el sitio en vivo

Ordenado por impacto real, no por facilidad.

### Critico

**1.1 — El sitio se sirve completo en dos dominios, sin canonical.**
`https://www.thynktask.com/` devuelve **200**, no redirige. Y ninguna pagina
tenia etiqueta `<link rel="canonical">`. Google ve dos copias completas del
sitio y reparte la autoridad entre las dos. Es el problema mas caro de la lista
y el mas barato de arreglar.

Lo mismo pasa con las URLs sin extension: `/services` y `/services.html`
**ambas** devuelven 200. Son otra vez dos URLs por pagina.

**1.2 — No hay sitemap.xml.** `https://thynktask.com/sitemap.xml` daba 404, y
`robots.txt` (que solo decia `User-agent: * / Allow: /`) no apuntaba a ninguno.

**1.3 — Datos estructurados casi ausentes.** Solo `index.html` tenia JSON-LD.
Faltaba lo que mas rinde en este negocio:
- Ningun `FAQPage`, aunque la home ya tiene 5 preguntas escritas. Es el
  rich snippet mas facil de ganar aqui.
- Ningun `Service`, `Person`, `BreadcrumbList` ni `ContactPage`.
- El `ProfessionalService` declaraba `"addressLocality": "Hampton Roads"`.
  Hampton Roads es una region, no una ciudad. Como localidad es invalido.
- Sin `url`, sin `@id`, sin `priceRange`, sin catalogo de servicios.

### Importante

**1.4 — Contenido delgado donde mas importa.** La pagina de Newport News, que
es la unica pagina local y por tanto la punta de lanza del SEO local, tenia
**336 palabras**. Services tenia 402. Para competir en "transaction coordinator
Newport News VA" eso no alcanza.

**1.5 — Una sola ciudad de ocho.** El sitio nombra ocho ciudades objetivo en el
texto y en `areaServed`, pero solo Newport News tiene pagina propia. Nombrar una
ciudad en una lista no posiciona; hace falta una pagina por ciudad.

**1.6 — Enlazado interno pobre.** Desde el cuerpo de la home no salia ni un
enlace a la pagina de Newport News ni a Services. Solo el menu y el footer.

**1.7 — Metadatos sociales incompletos.** Sin `og:url`, sin `og:site_name`,
sin `og:image`, sin `twitter:card`. Al compartir el enlace sale sin tarjeta.

### Menor

**1.8 — Google Fonts bloqueando el render** (Archivo + Public Sans) con dos
`preconnect`. Con Georgia esto sobra por completo.

**1.9 — El `_next` del formulario era relativo** (`thank-you.html`). FormSubmit
espera URL absoluta.

**1.10 — `thank-you.html` tenia `noindex`** — eso estaba bien y se conservo.

---

## 2. Lo que ya quedo arreglado en el rediseno

Todo esto esta hecho en `~/thynktask-site/`, listo para revisar.

| # | Arreglo |
|---|---------|
| 1.1 | `<link rel="canonical">` absoluto en las 6 paginas. Resuelve www y la doble URL con/sin `.html` |
| 1.2 | `sitemap.xml` con las 5 paginas indexables + `robots.txt` apuntando a el y excluyendo `/thank-you.html` |
| 1.3 | JSON-LD en las 5 paginas: `ProfessionalService` (con `@id`, `url`, `priceRange`, `hasOfferCatalog`, 8 ciudades como `City`), `WebSite`, `FAQPage` (home, 6 preguntas), `Service` + `FAQPage` (Newport News, 4 preguntas), `Person` + `AboutPage`, `ContactPage` + `ContactPoint`, y `BreadcrumbList` en todas las internas. `addressLocality` invalido eliminado |
| 1.4 | Newport News: 336 → ~1.100 palabras, con contenido local real (barrios, cierres por settlement en Virginia, Fort Eustis y financiamiento VA) y su propio FAQ. Services: 402 → ~780 |
| 1.6 | Enlaces internos desde el cuerpo: home → Newport News (3 veces, incluido dentro del FAQ), services → Newport News, Newport News → services y about |
| 1.7 | `og:url`, `og:site_name`, `og:locale`, `og:type` y `twitter:card` en todas |
| 1.8 | Google Fonts eliminado por completo. Georgia es fuente de sistema: dos requests menos y nada bloqueando el render |
| 1.9 | `_next` ahora absoluto: `https://thynktask.com/thank-you.html` |
| — | Migas de pan visibles (`.crumbs`) en las paginas internas, coherentes con el `BreadcrumbList` |
| — | `aria-current="page"` puesto en el HTML. El JS viejo lo calculaba comparando `services.html` contra la URL servida `/services`, asi que nunca acertaba |

### Un hallazgo que toca tambien al email

El token de texto dorado `#9A7B22` que fija `SETUP.md` da **4.02:1** sobre
blanco. El minimo AA para texto chico es 4.5:1, asi que no pasa, aunque
SETUP.md dice que si. En el sitio lo corregi a **`#8B6F1F`** (4.78:1 sobre
blanco, 4.51:1 sobre el warm white y sobre el gold pale). Se ve practicamente
igual.

Vale la pena cambiarlo tambien en `template.html` del email, donde se usa en
los eyebrows, los checks y el rotulo del panel. Es buscar y reemplazar
`#9a7b22` por `#8b6f1f`.

Por lo mismo se ajustaron dos grises secundarios (`--muted` y `--light`) y se
agrego `--edge` para los bordes de inputs y botones fantasma, que necesitan
3:1 como componente de interfaz. Todo el sitio pasa AA ahora; la unica
excepcion deliberada es la barra dorada decorativa bajo el header, que no
transmite informacion.

---

## 3. Lo que necesita decision o acceso de Tahiri

Esto no lo puedo resolver desde el codigo.

**3.1 — Redirigir www → raiz.** El canonical le dice a Google cual prefieres,
pero lo correcto es un 301. Es una Redirect Rule en Cloudflare, no es codigo.
Sin esto el problema 1.1 queda a medias.

**3.2 — Definir la direccion. DECIDIDO.**
No se publica direccion. El negocio se opera desde casa y no se quiere
trafico de clientes alli. La ubicacion publica es **Newport News, Virginia**,
sin calle.

Eso lo convierte en un **service-area business**, que es una configuracion
estandar y soportada, no un apaño. Ya aplicado en el sitio: el campo
"Location" de todas las paginas dice Newport News, VA, y el schema lleva
`addressLocality: "Newport News"` sin `streetAddress`.

Ojo con no confundir dos cosas que el sitio ahora distingue bien:
- **Donde estamos**: Newport News, VA. Es el campo Location y el schema.
- **A donde servimos**: las 8 ciudades de Hampton Roads. Es `areaServed` y
  el texto de servicio. **No cambia.**

**3.3 — Reclamar el Google Business Profile.**
Para "transaction coordinator cerca de mi" y el paquete de mapas, el GBP pesa
mas que todo el on-page junto.

Hay que crearlo como **service-area business**: en el alta, cuando pregunta
si los clientes pueden visitar el local, se responde **No**. Google pide una
direccion para verificar que el negocio existe, pero **no se muestra** en el
perfil; lo que se ve publicamente son las areas de servicio.

Areas a declarar: las 8 ciudades de `areaServed`. La categoria principal mas
ajustada es "Real estate consultant" o similar; Google no tiene una categoria
exacta para transaction coordinator.

**3.4 — Testimonios reales.** El HTML viejo traia la seccion comentada
esperando citas. Con permiso de los agentes se pueden publicar y marcar con
`Review`. Las estrellas en resultados suben el click de forma notable. No
invente ninguno.

**3.5 — Dos imagenes que faltan.** Un `og:image` (1200x630 px) y el headshot de
Tahiri, que el HTML ya tiene previsto en un comentario. No puse `og:image`
apuntando a un archivo inexistente porque un 404 ahi es peor que no tenerlo.

**3.6 — Google Search Console.** Verificar el dominio y mandar el sitemap.
Sin eso no hay forma de medir nada de esto.

---

## 4. Plan de paginas

### Fase 1 — Las 7 ciudades que faltan

Mismo patron de URL que la de Newport News, que ya funciona:
`transaction-coordinator-<ciudad>-va.html`

| Ciudad | Angulo propio (para que no sean la misma pagina 8 veces) |
|---|---|
| Hampton | Langley AFB, mucho PCS y financiamiento VA |
| Norfolk | Naval Station Norfolk, rotacion militar constante |
| Virginia Beach | Volumen alto, segunda vivienda y costa |
| Chesapeake | Obra nueva, crecimiento residencial |
| Suffolk | Obra nueva y parcelas grandes |
| Williamsburg | Segunda vivienda, retiro, casas historicas |
| Yorktown | York County, mercado chico y de referidos |

**El riesgo real aqui es el contenido duplicado.** Ocho paginas iguales con la
ciudad cambiada no posicionan, y pueden penalizar. Cada una necesita barrios
propios, su angulo de la tabla, y un FAQ propio. Por eso recomiendo **dos o
tres por semana, bien escritas**, no las siete de golpe.

La de Newport News sirve de plantilla: la estructura (intro local → panel de
angulo propio → que manejamos → con quien trabajamos → como empieza → FAQ →
tambien cerca) ya esta probada.

### Fase 2 — Paginas por servicio &mdash; HECHA

Los cinco servicios eran secciones de una sola pagina, asi que ninguno podia
rankear por su termino. Ya tienen pagina propia (494&ndash;576 palabras cada
una), con `Service`, `BreadcrumbList` y su propio `FAQPage`:

- `buyer-side-transaction-coordinator-va.html`
- `listing-transaction-coordinator-va.html`
- `pre-listing-coordination-va.html`
- `dual-agency-transaction-coordinator-va.html`
- `real-estate-compliance-review-va.html`

`services.html` quedo de indice. El sitemap pasó de 5 a 10 URLs.

**Pendiente de revision:** la prosa nueva de esas cinco paginas la escribio
Claude. Describe el trabajo sin inventar datos del negocio, pero Tahiri no la
ha leido todavia.

### Fase 3 — Contenido de apoyo

Esto es lo que atrae agentes que todavia no buscan un TC, y da material para
enlazar hacia las paginas de ciudad:

- Cuanto cuesta un transaction coordinator en Virginia
- Que hace exactamente un TC (y que no hace)
- Linea de tiempo de un cierre en Virginia, dia por dia
- TC vs asistente virtual vs asistente con licencia
- Checklist de contrato ratificado para agentes de Virginia

### Terminos objetivo

Primarios, uno por pagina de ciudad:
`transaction coordinator <ciudad> VA`,
`real estate transaction coordinator <ciudad>`

Secundarios, para las paginas de servicio y de apoyo:
`contract to close coordinator Virginia`,
`real estate TC Hampton Roads`,
`transaction coordinator cost Virginia`,
`listing coordinator Virginia`

El sitio ya gano la parte dificil: el texto esta bien escrito y suena a persona.
Lo que falta es cobertura (mas paginas) y las senales tecnicas, que es
justamente lo que arregla este rediseno.

---

## 5. Orden sugerido

1. Revisar el rediseno y aprobarlo
2. Publicar + redirect www (3.1) + Search Console y sitemap (3.6)
3. Decidir la direccion (3.2) y reclamar el GBP (3.3)
4. Fase 1, dos o tres ciudades por semana
5. Pedir testimonios (3.4) mientras tanto
6. Fase 2 y 3
