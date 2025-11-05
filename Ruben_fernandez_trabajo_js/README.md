# WebDesign Pro - Trabajo Final JavaScript

## Descripción del Proyecto

Este es un proyecto ficticio desarrollado como trabajo final para el módulo de JavaScript Avanzado. Se trata del sitio web de una empresa de diseño web llamada "WebDesign Pro".

## Estructura del Proyecto

```
ruben_fernandez_trabajo_js/
├── index.html              # Página de inicio (portada)
├── galeria.html            # Galería de proyectos
├── presupuesto.html        # Formulario de presupuesto
├── contacto.html           # Página de contacto con mapa
├── css/
│   └── style.css           # Estilos CSS principales
├── js/
│   ├── main.js             # JavaScript principal (carga de noticias, navegación)
│   ├── gallery.js          # JavaScript para la galería
│   ├── budget.js           # JavaScript para presupuesto y validaciones
│   └── contact.js          # JavaScript para contacto y mapa
├── data/
│   └── noticias.json       # Archivo JSON con noticias
├── img/                    # Carpeta para imágenes (placeholder)
└── README.md               # Este archivo
```

## Características Implementadas

### ✅ Página de Inicio (index.html) - 2 puntos
- **4 secciones**: Hero, Servicios, Sobre Nosotros, Noticias
- **Carga de noticias**: Desde archivo JSON externo mediante AJAX
- **Navegación responsiva** con efectos de scroll
- **Animaciones CSS** y JavaScript

### ✅ Página de Galería (galeria.html) - 1 punto
- **Galería dinámica** con filtros por categoría
- **Modales** para vista detallada de proyectos
- **Animaciones** de entrada y hover effects
- **Interfaz intuitiva** con botones de acción

### ✅ Página de Presupuesto (presupuesto.html) - 3 puntos

#### Datos de Contacto (1 punto):
- **Nombre**: Solo letras, máximo 15 caracteres
- **Apellidos**: Solo letras, máximo 40 caracteres  
- **Teléfono**: Solo números, exactamente 9 dígitos
- **Email**: Validación de formato estándar
- **Validación en tiempo real** con JavaScript

#### Presupuesto (2 puntos):
- **Productos**: 4 opciones con precios (Web Básica: 500€, Web Avanzada: 1200€, E-commerce: 2000€, App Móvil: 3000€)
- **Plazo**: Input numérico con descuentos automáticos (>60 días: 10%, >90 días: 15%)
- **Extras**: 5 opciones con checkbox (SEO: 200€, Mantenimiento: 150€, Hosting: 100€, Dominio: 25€, SSL: 50€)
- **Cálculo dinámico**: Actualización automática sin botones ni recarga
- **Validación completa**: Todos los campos obligatorios incluida aceptación de condiciones

### ✅ Página de Contacto (contacto.html) - 1 punto
- **Mapa dinámico**: OpenStreetMaps con Leaflet
- **Marcador de oficina**: Ubicación de la empresa en Madrid
- **Calculador de rutas**: Desde dirección del cliente
- **Geolocalización**: Obtener ubicación actual del usuario
- **Formulario de contacto**: Con validaciones básicas

### ✅ Estilo y Elementos Obligatorios (1 punto)
- **Diseño moderno**: Paleta de colores azul/gris inspirada en sitios profesionales
- **Logo/Nombre**: "WebDesign Pro" en header
- **Navegación fija**: Permanece visible durante scroll con página activa resaltada
- **Footer completo**: Redes sociales, dirección, aviso legal
- **Diseño responsivo**: Adaptado a móviles y tablets

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica y moderna
- **CSS3**: Diseño responsivo, flexbox, grid, animaciones
- **JavaScript ES6+**: Funcionalidades interactivas y validaciones
- **AJAX/Fetch**: Carga asíncrona de noticias desde JSON
- **Leaflet**: Mapas dinámicos con OpenStreetMaps
- **Font Awesome**: Iconografía
- **APIs**: Nominatim para geocodificación

## Funcionalidades JavaScript Destacadas

### Validaciones Formulario:
- Validación en tiempo real de todos los campos
- Expresiones regulares para formato de datos
- Mensajes de error personalizados
- Prevención de envío con datos incorrectos

### Cálculo Dinámico:
- Actualización automática del presupuesto
- Cálculo de descuentos por plazo
- Suma de extras seleccionados
- Interfaz reactiva sin recargas

### Galería Interactiva:
- Filtrado por categorías con animaciones
- Sistema de modales responsivo
- Efectos hover y transiciones suaves

### Mapa Dinámico:
- Integración con OpenStreetMaps
- Cálculo de rutas y distancias
- Geolocalización del usuario
- Geocodificación de direcciones

## Cómo Usar el Proyecto

1. **Abrir index.html** en un navegador web moderno
2. **Navegar** entre páginas usando el menú superior
3. **Probar funcionalidades**:
   - Ver noticias cargándose dinámicamente
   - Filtrar proyectos en la galería
   - Calcular presupuestos personalizados
   - Usar el mapa para calcular rutas

## Compatibilidad

- **Navegadores**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Dispositivos**: Responsive para móviles, tablets y escritorio
- **JavaScript**: ES6+ required

## Notas del Desarrollo

Este proyecto fue desarrollado siguiendo las especificaciones del trabajo final, manteniendo un nivel apropiado para un estudiante de JavaScript avanzado. Se priorizó la funcionalidad sobre el diseño gráfico elaborado, implementando todas las validaciones y características requeridas.

**Autor**: Estudiante  
**Fecha**: Noviembre 2024  
**Versión**: 1.0