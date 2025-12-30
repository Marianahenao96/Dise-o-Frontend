# Cheese Boards - Professional Portfolio Website

Sitio web profesional para Cheese Boards, una tienda de tablas de quesos artesanales. Sitio estático desarrollado con HTML5, CSS3 y JavaScript.

## 🚀 Características

- **Frontend Profesional**: Diseño moderno y responsive con HTML5 y CSS3
- **100% Estático**: No requiere servidor ni base de datos, funciona abriendo directamente el HTML
- **Funcionalidades**:
  - Galería de productos (tablas de quesos)
  - Página de detalle para cada producto con descripciones profesionales
  - Página de contacto
  - Página de puntos de venta
  - Blog
  - Página "Nosotros"
  - Diseño responsive para móviles, tablets y desktop
  - Animaciones suaves con AOS (Animate On Scroll)

## 📋 Requisitos

Ninguno. El sitio funciona abriendo el archivo `index.html` directamente en cualquier navegador moderno.

**Navegadores compatibles:**
- Chrome/Edge (recomendado)
- Firefox
- Safari
- Opera

## 🛠️ Instalación y Uso

### Opción 1: Abrir directamente
1. **Clonar o descargar el repositorio**
2. **Abrir `index.html`** en tu navegador preferido

### Opción 2: Usar un servidor local (recomendado para desarrollo)

#### Con Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Con Node.js (http-server):
```bash
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar en el directorio del proyecto
http-server -p 8000
```

#### Con PHP:
```bash
php -S localhost:8000
```

Luego abrir en el navegador:
```
http://localhost:8000
```

## 📁 Estructura del Proyecto

```
cheese-boards/
├── css/
│   └── styles.css              # Estilos principales (diseño profesional)
├── img/                        # Imágenes del sitio
│   ├── tablaDeQuesos1-6.*     # Imágenes de productos
│   ├── cheeseBoard1.png       # Logo
│   └── ...                    # Otras imágenes
├── js/
│   └── product-detail-static.js  # JavaScript mínimo para detalles de productos
├── views/                     # Páginas HTML
│   ├── blog.html             # Página del blog
│   ├── contactUs.html        # Página de contacto
│   ├── pointsOfSale.html     # Puntos de venta
│   ├── product-detail.html   # Detalle de producto
│   └── us.html               # Página "Nosotros"
├── index.html                # Página principal
└── README.md                 # Este archivo
```

## 📄 Páginas Incluidas

### Página Principal (`index.html`)
- Hero section con título y descripción
- Imagen destacada
- Galería de productos (6 tablas de quesos)
- Navegación a todas las secciones

### Detalle de Producto (`views/product-detail.html`)
- Muestra información detallada de cada tabla de queso
- Descripción profesional y extensa
- Imagen del producto
- Precio y categoría
- Productos relacionados
- Navegación breadcrumb

### Otras Páginas
- **Contacto**: Formulario de contacto
- **Puntos de Venta**: Información de ubicaciones
- **Blog**: Entradas del blog
- **Nosotros**: Información sobre la empresa

## 🎨 Personalización

Los estilos se encuentran en `css/styles.css`. El archivo usa variables CSS para facilitar la personalización:

```css
:root {
    --primary-color: #8B4513;
    --secondary-color: #D4A574;
    --text-color: #333;
    --font-primary: 'Playfair Display', serif;
    --font-secondary: 'Inter', sans-serif;
    /* ... más variables */
}
```

### Colores principales
- **Primary**: Marrón (#8B4513)
- **Secondary**: Dorado (#D4A574)
- **Text**: Gris oscuro (#333)

### Tipografías
- **Títulos**: Playfair Display (Google Fonts)
- **Texto**: Inter (Google Fonts)

## 📱 Responsive Design

El sitio está completamente optimizado para todas las pantallas:
- **Móviles** (320px - 768px)
- **Tablets** (768px - 1024px)
- **Desktop** (1024px+)

Utiliza:
- CSS Grid y Flexbox para layouts flexibles
- Media queries para breakpoints responsivos
- Imágenes optimizadas
- Menú hamburguesa en móviles

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con variables, Grid y Flexbox
- **JavaScript**: Mínimo (solo para interactividad básica en detalles de producto)
- **Bootstrap 5**: Framework CSS para componentes responsive
- **AOS Library**: Animaciones al hacer scroll
- **Google Fonts**: Tipografías profesionales

## 📝 Productos Incluidos

El sitio incluye 6 productos de ejemplo:

1. **Mediterránea** - $85.000
2. **Mística** - $95.000
3. **Marquesa** - $105.000
4. **Tabla Grande** - $150.000
5. **Madeira** - $110.000
6. **Amaranto** - $120.000

Cada producto tiene una descripción profesional detallada.

## 🚀 Despliegue

Para desplegar el sitio en cualquier hosting estático:

1. **Sube todos los archivos** al servidor (excepto archivos innecesarios como `.git`, `node_modules`, etc.)
2. Asegúrate de que la estructura de carpetas se mantenga
3. El archivo `index.html` debe estar en la raíz
4. Funciona en cualquier hosting estático:
   - GitHub Pages
   - Netlify
   - Vercel
   - Firebase Hosting
   - AWS S3
   - Cualquier servidor web estándar

### GitHub Pages (Ejemplo)

1. Sube el código a un repositorio de GitHub
2. Ve a Settings > Pages
3. Selecciona la rama main
4. El sitio estará disponible en `https://tuusuario.github.io/nombre-repo`

## 📄 Licencia

ISC

## 👤 Autor

Mariana Henao

## 🙏 Agradecimientos

- **Bootstrap** para el framework CSS responsive
- **AOS (Animate On Scroll)** para las animaciones elegantes
- **Google Fonts** para las tipografías profesionales (Playfair Display e Inter)

## 📞 Contacto

Para más información, visita la página de contacto en el sitio web.

---

**Nota**: Este es un sitio web estático diseñado para portafolio profesional. No requiere backend, base de datos ni servidor para funcionar.
