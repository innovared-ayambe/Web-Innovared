# Guía de Diseño y Arquitectura Frontend - Innova Red

## 1. Stack Tecnológico y Arquitectura
- **Frontend:** React + TypeScript (`.tsx`).
- **Estilos:** CSS Modules (`.module.css`) para estilos encapsulados por componente + archivos globales (`variables.css` y `global.css`) para el reset, tipografías y variables `:root`.
- **Backend y Base de Datos:** PHP como capa API RESTful conectada a una base de datos relacional **SQL** (MySQL/MariaDB en XAMPP local y hosting en producción).
- **Flujo de Datos:** El frontend consume datos exclusivamente mediante peticiones HTTP (`fetch` / `axios`) hacia endpoints PHP que devuelven respuestas en formato **JSON**.
- **Activos:** El logotipo principal (`logo-innovared.svg`) se ubica en `public/` en formato vectorial transparente.

---

## 2. Paleta de Colores (Variables CSS)
Todos los colores deben declararse en `:root` y consumirse mediante `var(--nombre-variable)` dentro de los archivos `.module.css`. **Prohibido usar códigos hexadecimales directos dentro de los módulos.**

- **Fondo Principal (Claro):** `#FFFFFF` (`--bg-main`)
- **Fondo Secundario / Secciones suaves:** `#F8FAFC` (`--bg-secondary`)
- **Superficie de Tarjetas (Negro no puro / Carbón profundo):** `#12151C` (`--bg-card`)
- **Azul Eléctrico Principal (Acentos, botones, bordes):** `#0055FF` (`--color-primary`)
- **Azul Eléctrico Profundo (Degradado / Hover):** `#0033CC` (`--color-primary-dark`)
- **Azul Eléctrico Brillante (Detalles / Brillos):** `#0088FF` (`--color-primary-light`)
- **Texto sobre fondo claro (Negro suave):** `#12151C` (`--text-dark`)
- **Texto secundario sobre fondo claro:** `#475569` (`--text-muted`)
- **Texto sobre tarjetas oscuras:** `#FFFFFF` (`--text-light`)
- **Texto secundario sobre tarjetas oscuras:** `#CBD5E1` (`--text-light-muted`)

---

## 3. Reglas de Componentes y UI
- **Sin Modo Oscuro Global:** La aplicación mantiene un esquema fijo de fondo claro (`#FFFFFF`) con tarjetas de alto contraste en tono carbón (`#12151C`). No implementar `prefers-color-scheme: dark`.
- **Navbar (Barra de Navegación):**
  - Fondo blanco sólido (`#FFFFFF`) con una línea inferior sutil (`1px solid #E2E8F0`) o sombra ligera al hacer scroll.
  - Enlaces en negro suave (`#12151C`) con transición a azul eléctrico (`#0055FF`) en estado `:hover` o activo.
- **Tarjetas (Cards):**
  - Fondo `#12151C` (negro carbón, nunca `#000000` puro).
  - Borde definido en azul eléctrico: `1px solid #0055FF` (o `1.5px solid`).
  - Texto principal en blanco (`#FFFFFF`) y descripciones en gris claro (`#CBD5E1`).
  - Hover: ligero desplazamiento vertical (`translateY(-4px)`) y resplandor azul sutil (`box-shadow: 0 8px 24px rgba(0, 85, 255, 0.25)`).
- **Geometría y Bordes:**
  - Bordes redondeados suaves en toda la interfaz: `12px` (`--radius-card`) para tarjetas/contenedores y `8px` (`--radius-btn`) para botones e inputs.

---

## 4. Tipografía (Google Fonts)
- **Títulos y Encabezados (`h1` - `h4`):** `'Plus Jakarta Sans', sans-serif` (Pesos: `600`, `700`).
- **Cuerpo de texto, enlaces y botones:** `'Inter', sans-serif` (Pesos: `400`, `500`, `600`).
- *Nota:* Las fuentes deben importarse en `index.html` o `global.css` mediante variables (`--font-heading` y `--font-body`) para facilitar su reemplazo futuro.

---

## 5. Restricciones Estrictas (Lo que NO debe hacerse)
- **NO** usar negro puro (`#000000`) ni cian pastel fuera de la paleta definida.
- **NO** usar librerías CSS pesadas (Bootstrap, Material UI, etc.); construir componentes limpios con CSS Modules.
- **NO** usar `any` en TypeScript; definir interfaces (`interface` o `type`) claras para las props de los componentes y las respuestas de la API en PHP.
- **NO** diseñar vistas rígidas; todo componente debe ser 100% *responsive* (Mobile First) usando CSS Grid y Flexbox.
- **NO** realizar consultas SQL ni incluir credenciales de base de datos en el código del frontend (React/TypeScript); toda interacción con SQL debe pasar por endpoints PHP usando consultas preparadas (`PDO` o `MySQLi`) y responder en JSON.