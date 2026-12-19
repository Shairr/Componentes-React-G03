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
| `ProductCard` | `ProductCard` | `product: object`, `onAdd: function` | No | Sí (6 cafés desde `src/data/products.js`) | Andrés Pozo (`@andrespozo237-coder`) |
| `CategoryPill` / `CategoryFilterBar` | `CategoryFilter` | `categories: string[]`, `selected: string`, `onSelect: function` | No | No (renderiza 5 botones con `aria-pressed`) | Andrés Pozo (`@andrespozo237-coder`) |
| | | | | | |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | CAFETAL ofrece café de especialidad ecuatoriano y colombiano de origen único. Las 4 fichas de origen y especificaciones están en `src/data/features.js` (`initialFeatures`). El catálogo de 6 cafés y las 5 categorías están en `src/data/products.js` (`initialProducts`, `categories`). |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `feature.id` (`"f1"`, `"f2"`, `"f3"`, `"f4"`) en `FeatureCard`. `product.id` (`"p1"` a `"p6"`) en `ProductCard` y el nombre de cada categoría en `CategoryFilter`. *(Y `testimonial.id` en las listas restantes).* |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | En `FeatureCard`: botón `<button type="button">` «Ver especificaciones» / «Ocultar ficha» con `onClick`. En `ProductCard`: botón `<button type="button">` «Agregar al pedido» con `aria-label` propio por café y deshabilitado cuando está agotado. |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | Al pulsar una ficha, se despliegan sus especificaciones técnicas y se actualiza la sección «Ficha seleccionada» (`expandedFeatureId` en `App`). Al agregar un café, se actualiza `order` en `App` (contador y total del pedido en vivo). |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onToggle(feature.id)` sube el aviso a `handleToggleFeature` en `App`, y la segunda instancia de `Section` muestra el detalle activo en un párrafo con `aria-live="polite"`. En el catálogo, `onAdd(product)` sube el aviso a `handleAddToOrder` en `App`, actualizando el resumen del pedido con `aria-live="polite"` (listo para conectarse con `Navbar`). |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | En `FeatureCard`: renderizado condicional con `&&` para mostrar `{feature.details}` solo cuando `isExpanded` es `true`. En `App`: ternario que muestra el detalle de `selectedFeature` o un mensaje guía cuando no hay ninguna ficha seleccionada. En `ProductCard`: insignia «Agotado» y botón `disabled` cuando `product.inStock === false` (`Pacamara Honey Nanegalito`). En el catálogo: «Tu pedido está vacío.» sin ítems y mensaje de categoría vacía al elegir «Packs Regalo». |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | `CategoryFilter` renderiza botones con `aria-pressed={selected === category}` dentro de `role="group"`; `selectedCategory` vive en `App` con `useState("Todos")` y `visibleProducts` se calcula en el render con `.filter()` (no en otro `state`). |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | *(Se completará al integrar el `useEffect` de `document.title` y/o `localStorage` en `App`).* |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | Colores: `--color-bg: #faf6f1`, `--color-surface: #ffffff`, `--color-surface-soft: #f5e6d8`, `--color-dark: #1e1610`, `--color-text: #1e1610`, `--color-text-muted: #5c524b`, `--color-accent: #8c4b1f`, `--color-accent-hover: #703b18`, `--color-accent-light: #c68642`, `--color-border: rgba(44, 26, 14, 0.14)`. Tipografías: `--font-heading: "Playfair Display", Georgia, serif`, `--font-sans: "Plus Jakarta Sans", system-ui, sans-serif`. Espaciados: `--space-xs: 4px`, `--space-sm: 8px`, `--space-md: 16px`, `--space-lg: 24px`, `--space-xl: 40px`, `--space-2xl: 64px`. Radios: `--radius-sm: 8px`, `--radius-md: 16px`, `--radius-lg: 24px`, `--radius-pill: 9999px`. |
| Qué Auto layout pasa a `flex` y cuál a `grid` | `flex`: apilado vertical interno de `FeatureCard` (`.card`), encabezado de `Section` (`.header`), badges (`.badgePill`), barra de navegación (`Navbar`) y filas de botones/filtros. `grid`: grilla responsive de tarjetas dentro de `Section` (`.content` con `repeat(auto-fit, minmax(250px, 1fr))`) para las fichas de origen, catálogo de productos y testimonios. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | `Section.module.css` → `.section`, `.header`, `.eyebrow`, `.title`, `.content` (`className={styles.section}`); `FeatureCard.module.css` → `.card`, `.badgePill`, `.title`, `.description`, `.details`, `.toggleButton` (`className={styles.card}`); `ProductCard.module.css` → `.card`, `.cardFeatured`, `.cardSoldOut`, `.imageBox`, `.badgeRow`, `.previewArea`, `.originBadge`, `.featuredBadge`, `.soldOutBadge`, `.content`, `.meta`, `.roast`, `.rating`, `.star`, `.title`, `.notes`, `.footer`, `.priceBlock`, `.weight`, `.price`, `.addButton`, `.srOnly` (`className={styles.card}`); `CategoryFilter.module.css` → `.filters`, `.pill`, `.pillActive` (`className={styles.filters}`). *(Cada integrante agrega aquí su `.module.css` y clases al integrar).* |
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
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | `ProductCard` y `CategoryFilter` | `TarjetaProducto.jsx` (nombre en español distinto al diseño en Figma y stub vacío en `main`) | Renombrado a `ProductCard.jsx` y `ProductCard.module.css`; creado `CategoryFilter.jsx` y `CategoryFilter.module.css` (`f3b67d6`) |
| 2 | Props: el nombre del dato o un objeto | `ProductCard` | En `dev` (`6f7fc24`): `TarjetaProducto({ producto, origen, tueste, calificacion, resenas, nombre, descripcion, presentacion, precio, imagen, alt, destacado, textoBoton, onAgregar, children })` | `const ProductCard = ({ product, onAdd }) =>` y `const CategoryFilter = ({ categories, selected, onSelect }) =>` (`f3b67d6`) |
| 3 | Pureza: los datos llegan por props | `ProductCard` | En `dev` (`6f7fc24`): valores quemados por defecto (`"COLOMBIA • HUILA"`, `"Reserva Especial Huila"`, `18.5`, `"Notas a caramelo..."`) | Todos los datos llegan por `props` desde `src/data/products.js` (`initialProducts`, `categories`) (`f3b67d6`) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `ProductCard`, `CategoryFilter` y `App` | No existía lista de productos ni componente de filtros con `.map()` | `App.jsx` renderiza `visibleProducts.map()` con `key={product.id}` dentro de una 3.ª instancia de `Section`; `CategoryFilter` usa `key={category}` (`a71fb50`) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `ProductCard` y `CategoryFilter` | En `dev` (`6f7fc24`): no manejaba estado agotado (`disabled`) ni `role="group"` para filtros | `<article>` y `<button type="button" disabled={!inStock}>` en `ProductCard`; `role="group"` con `<button type="button">` en `CategoryFilter` (`f3b67d6`) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `ProductCard` y `CategoryFilter` | En `dev` (`6f7fc24`): botón repetido solo decía `"+ Agregar"` sin nombre del producto; `<span>` de rating usaba `aria-label` sin rol; `.roast` (`#b86b35`, `4.04:1`) y `.rating` (`#c27d38`, `3.34:1`) fallaban contraste 4.5:1 | `useId()` en `ProductCard`, `aria-label="Agregar <name> al pedido"`, `.srOnly` en rating, `aria-pressed` en `CategoryFilter`, contraste ≥ `6.03:1` (incluido «Agotado» `6.80:1`) y `:focus-visible` (`f3b67d6`) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `App`, `ProductCard` y `CategoryFilter` | No existía estado para `order` ni para `selectedCategory` | `order` y `selectedCategory` viven en `App` con `useState`, `handleAddToOrder` reemplaza sin mutar y `visibleProducts` se calcula en render con `.filter()` (`a71fb50`) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `ProductCard.module.css`, `CategoryFilter.module.css` y `src/data/products.js` | En `dev` (`6f7fc24`): `@import` de Google Fonts, hex fijos y `width: 315px` fijo dentro de `TarjetaProducto.module.css`; sin `src/data/products.js` | Variables `var(--...)` de `src/index.css`, `width: 100%` adaptable a móvil, rutas con `./` y datos en `src/data/products.js` (`f3b67d6`) |
