# Mapa del diseño: de Figma a React

Equipo: 3 · Emprendimiento: CAFETAL · Figma: https://www.figma.com/design/d3hsrl0rx4ExxhTSA1sHiX/Coffee-Ecommerce-%E2%80%94-React-Ready?t=0WLcNu6UWsjgr5ML-1

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `Inicio - Desktop` | `App` | |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `Header` | `Header` | `orderCount: number` | No | No | |
| `Section «Nuestro menú»` | `Section` | `title: string` | Sí | Sí (2 usos) | |
| `ProductCard` | `ProductCard` | `product: object`, `onAdd: function` | No | Sí | |
| | | | | | |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | |
| Qué Auto layout pasa a `flex` y cuál a `grid` | |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | |
| Contraste del texto principal (DevTools) | |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | | | |
| 2 | Props: el nombre del dato o un objeto | | | |
| 3 | Pureza: los datos llegan por props | | | |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | | | |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | | | |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | | | |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | | | |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | | | |
