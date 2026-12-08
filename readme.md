# LabsWork - Landing Page 🔬

Una landing page moderna, responsiva y orientada a la conversión para un Laboratorio de Reparación de Precisión y Equipos de Alta Tecnología. 

El sitio está diseñado con un enfoque técnico y minimalista (Dark Theme), destacando los servicios especializados, la metodología de trabajo y facilitando el contacto directo con los clientes a través de un formulario funcional y un enlace a WhatsApp.

## 🚀 Características Principales

* **Diseño Responsivo:** Optimizado para dispositivos móviles, tablets y pantallas de escritorio.
* **Formulario de Contacto Funcional:** Integrado con Web3Forms para enviar consultas directamente al correo sin necesidad de un backend propio.
* **Validación de Datos:** Campos obligatorios con mensajes de error personalizados en español.
* **Llamados a la Acción (CTA):** Enlace directo a WhatsApp para asistencia instantánea.
* **Interfaz de Usuario (UI):** Estética "tech" utilizando Tailwind CSS, tipografías monoespaciadas y variables CSS personalizadas.

## 🛠️ Tecnologías Utilizadas

* **HTML5** semántico.
* **Tailwind CSS v4** (compilado y minificado a CSS estático mediante `@tailwindcss/cli`).
* **CSS3** (Variables globales para el esquema de colores y scrollbar personalizado).
* **Web3Forms** (API para el procesamiento del formulario de contacto).
* **Google Fonts:** `Inter` (texto general) y `JetBrains Mono` (acentos técnicos).
* **Íconos SVG inline** (sin fuentes externas ni bloqueo de renderizado).

## 📁 Estructura del Proyecto

```text
├── assets/
│   ├── apple-touch-icon.png # Ícono 180x180 para accesos directos en iOS/móviles
│   ├── logo.ico             # Favicon optimizado (16x16, 32x32, 48x48)
│   ├── logo.png             # Logotipo oficial sin fondo para header y footer
│   ├── og-image.png         # Imagen Open Graph (1200x630) para redes sociales
│   └── videos/
│       ├── videoPagina.mp4  # Video optimizado de presentación en la sección principal
│       └── videoPoster.jpg  # Imagen de vista previa (poster) del video
├── css/
│   ├── input.css            # Fuente de estilos (Tailwind + variables y estilos base)
│   └── index.css            # Hoja de estilos compilada y minificada para producción
├── js/
│   └── index.js             # Menú móvil, FAQ exclusivo, scroll-spy y envío del formulario
├── .gitignore               # Exclusión de node_modules
├── index.html               # Estructura principal de la página
├── LICENSE                  # Licencia MIT
├── package.json             # Scripts y dependencias de compilación CSS
├── readme.md                # Documentación del proyecto
├── robots.txt               # Directivas de rastreo para buscadores
└── sitemap.xml              # Mapa del sitio para indexación SEO
```

## 🔧 Compilación de estilos

Tras modificar clases en `index.html` o estilos en `css/input.css`, regenera `css/index.css` ejecutando:

```bash
npm install
npm run build:css
```