# Mapa del diseño: de Figma a React

Equipo: 3 · Emprendimiento: CAFETAL · Figma: https://www.figma.com/design/d3hsrl0rx4ExxhTSA1sHiX/Coffee-Ecommerce-%E2%80%94-React-Ready?t=0WLcNu6UWsjgr5ML-1

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `HomePage` (`03. Page: Inicio`) | `App` | Página principal de CAFETAL (café de especialidad): el cliente conoce el origen y especificaciones del café, filtra y explora el catálogo, agrega productos a su pedido viendo el contador en vivo, y consulta la suscripción mensual y testimonios. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `FeaturesSection` / `CatalogSection` / `TestimonialsSection` | `Section` | `title: string`, `eyebrow?: string`, `children: ReactNode` | Sí | Sí (2+ usos) | Fernando Camatón (`@Rarexz08`) |
| `FeatureCard` | `FeatureCard` | `feature: object`, `isExpanded: boolean`, `onToggle: function` | No | Sí (4 usos) | Fernando Camatón (`@Rarexz08`) |
| | | | | | |
| | | | | | |
| | | | | | |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | CAFETAL ofrece café de especialidad ecuatoriano y colombiano de origen único. Las 4 fichas de origen y especificaciones están en `src/data/features.js` (`initialFeatures`). *(El catálogo de 6+ cafés se agregará en `src/data/products.js`).* |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `feature.id` (`"f1"`, `"f2"`, `"f3"`, `"f4"`) en `FeatureCard`. *(Y `product.id` / `testimonial.id` en las listas restantes).* |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | En `FeatureCard`: botón `<button type="button">` «Ver especificaciones» / «Ocultar ficha» con `onClick`. *(Acción principal del catálogo: botón «Agregar al pedido» en `ProductCard`).* |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | Al pulsar una ficha, se despliegan sus especificaciones técnicas y se actualiza la sección «Ficha seleccionada». El dueño del estado `expandedFeatureId` es `App`. |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onToggle(feature.id)` sube el aviso a `handleToggleFeature` en `App`, y la segunda instancia de `Section` muestra el detalle activo en un párrafo con `aria-live="polite"`. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | En `FeatureCard`: renderizado condicional con `&&` para mostrar `{feature.details}` solo cuando `isExpanded` es `true`. En `App`: ternario que muestra el detalle de `selectedFeature` o un mensaje guía cuando no hay ninguna ficha seleccionada. |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | *(Se completará al integrar `CategoryFilter` con botones `aria-pressed` y `.filter()` en `App`).* |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | *(Se completará al integrar el `useEffect` de `document.title` y/o `localStorage` en `App`).* |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | Colores: `--color-bg: #faf6f1`, `--color-surface: #ffffff`, `--color-surface-soft: #f5e6d8`, `--color-dark: #1e1610`, `--color-text: #1e1610`, `--color-text-muted: #5c524b`, `--color-accent: #8c4b1f`, `--color-accent-hover: #703b18`, `--color-accent-light: #c68642`, `--color-border: rgba(44, 26, 14, 0.14)`. Tipografías: `--font-heading: "Playfair Display", Georgia, serif`, `--font-sans: "Plus Jakarta Sans", system-ui, sans-serif`. Espaciados: `--space-xs: 4px`, `--space-sm: 8px`, `--space-md: 16px`, `--space-lg: 24px`, `--space-xl: 40px`, `--space-2xl: 64px`. Radios: `--radius-sm: 8px`, `--radius-md: 16px`, `--radius-lg: 24px`, `--radius-pill: 9999px`. |
| Qué Auto layout pasa a `flex` y cuál a `grid` | `flex`: apilado vertical interno de `FeatureCard` (`.card`), encabezado de `Section` (`.header`), badges (`.badgePill`), barra de navegación (`Navbar`) y filas de botones/filtros. `grid`: grilla responsive de tarjetas dentro de `Section` (`.content` con `repeat(auto-fit, minmax(250px, 1fr))`) para las fichas de origen, catálogo de productos y testimonios. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | `Section.module.css` → `.section`, `.header`, `.eyebrow`, `.title`, `.content` (`className={styles.section}`); `FeatureCard.module.css` → `.card`, `.badgePill`, `.title`, `.description`, `.details`, `.toggleButton` (`className={styles.card}`). *(Cada integrante agrega aquí su `.module.css` y clases al integrar).* |
| Contraste del texto principal (DevTools) | Texto principal `#1E1610` sobre `#FAF6F1`: **16.5:1** (AAA). Texto secundario `#5C524B` sobre `#FFFFFF`: **7.7:1** (AAA). Acento `#8C4B1F` sobre `#F5E6D8`: **5.3:1** (AA, cumple ≥ 4.5:1). |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | `FeatureCard` | `FichaOrigen.jsx` (nombre distinto al del diseño en Figma) | Renombrado a `FeatureCard.jsx` y `FeatureCard.module.css` coincidiendo con Figma (`ed1063c`) |
| 2 | Props: el nombre del dato o un objeto | `FeatureCard` | `const FichaOrigen = ({ fichaOrigen, badge, title, description }) =>` (mezclaba objeto con props sueltas) | `const FeatureCard = ({ feature, isExpanded, onToggle }) =>` recibe el objeto `feature` y props de estado/evento (`ed1063c`) |
| 3 | Pureza: los datos llegan por props | `FeatureCard` | Textos por defecto escritos dentro del componente (`"01 • ORIGEN"`, `"100% Arábica de Altura"`, `"Granos seleccionados..."`) | Todos los datos llegan por `props` desde `src/data/features.js` (`ed1063c`) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `Section` y `App` | No existía contenedor reutilizable ni lista con `.map()` (en `App.jsx` quedaba un único `<MenuItem />` de prueba) | `Section` con `title`, `children` y `useId()` usado 2 veces; lista de `FeatureCard` con `.map()` y `key={feature.id}` (`ed1063c`) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `FeatureCard` y `Section` | `<article>` sin control interactivo para consultar especificaciones | `<section>` en `Section`, `<article>` y `<button type="button">` en `FeatureCard` (`ed1063c`) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `FeatureCard` y `Section` | `aria-labelledby={`ficha-origen-title-${fichaOrigen?.id \|\| "default"}`}` (id repetible si faltaba `id`), sin `aria-expanded` ni `aria-label` | `useId()` en `FeatureCard` y `Section`; botón con `aria-expanded={isExpanded}`, `aria-label` propio por ficha y `aria-live="polite"` (`ed1063c`) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `App` y `FeatureCard` | No existía estado para controlar qué ficha estaba desplegada | `expandedFeatureId` vive en `App` con `useState(null)`, baja como `isExpanded` y sube con `onToggle={handleToggleFeature}` (`ed1063c`) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `FeatureCard.module.css` y `src/index.css` | Colores fijos en hex (`#FFFFFF`, `#B86B35`, `#756A63`) y `@import` de Google Fonts dentro de `FichaOrigen.module.css`; sin `src/data/` | Variables de marca `var(--...)` en `src/index.css`, fuentes en `index.html`, datos en `src/data/features.js` y rutas con `./` (`ed1063c`) |
