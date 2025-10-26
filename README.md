# 🍔 Grill Master - Sistema de Ventas WhatsApp

[![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Font Awesome](https://img.shields.io/badge/Font%20Awesome-%23339AF0.svg?style=for-the-badge&logo=fontawesome&logoColor=white)](https://fontawesome.com/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/)

## 🚀 Descripción

**Grill Master** es un sistema web completo de ventas para restaurantes con integración directa a WhatsApp. Desarrollado con tecnologías frontend modernas, permite a los clientes navegar por un catálogo interactivo de productos, gestionar su carrito de compras y enviar pedidos directamente al restaurante a través de WhatsApp.

### ✨ Características Principales

- **🛒 Carrito de Compras Interactivo**: Sistema completo de gestión de pedidos con cantidades dinámicas
- **📱 Integración WhatsApp**: Envío automático de pedidos formateados al número del restaurante
- **🔍 Filtros por Categoría**: Navegación intuitiva por diferentes tipos de productos
- **💰 Cálculo Automático**: Totales y subtotales calculados en tiempo real
- **📱 Diseño Responsivo**: Optimizado para dispositivos móviles, tablets y desktop
- **🎨 Interfaz Moderna**: Diseño dark mode con efectos visuales atractivos
- **⚡ Rendimiento Optimizado**: Carga rápida con lazy loading de imágenes

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura semántica y accesible
- **CSS3** - Estilos modernos con variables CSS y animaciones
- **JavaScript ES6+** - Lógica de aplicación y manipulación del DOM
- **Font Awesome 6.5** - Iconografía profesional y consistente

### Características Técnicas
- **Responsive Design** - Adaptable a todos los dispositivos
- **Local Storage** - Persistencia de datos del carrito (opcional)
- **API WhatsApp** - Integración directa para envío de mensajes
- **Lazy Loading** - Optimización de carga de imágenes
- **CSS Grid & Flexbox** - Layout moderno y flexible

## 🍽️ Catálogo de Productos

El sistema incluye un catálogo completo con las siguientes categorías:

### 🍔 Hamburguesas
- Hamburguesa Clásica - S/ 12.00
- Hamburguesa Royal (Huevo y Queso) - S/ 15.00
- Hamburguesa a lo Pobre - S/ 18.50
- Hamburguesa Doble Carne - S/ 19.00
- Hamburguesa de Pollo Crispy - S/ 16.00

### 🥪 Sánguches
- Sánguche de Lomo Saltado - S/ 20.00
- Sánguche de Pollo a la Brasa - S/ 15.00
- Choripán Clásico - S/ 13.00
- Butifarra con Zarza Criolla - S/ 12.00

### 🍟 Papas y Más
- Salchipapa Clásica - S/ 14.00
- Salchipollo - S/ 16.00
- Papas Fritas con Cheddar y Tocino - S/ 18.00
- Alitas BBQ x6 - S/ 20.00
- Alitas Picantes x6 - S/ 20.00
- Tequeños de Queso x6 - S/ 15.00

### 🔥 Brochetas y Parrilla
- Anticuchos de Corazón - S/ 18.00
- Brocheta de Pollo - S/ 16.00
- Mollejitas a la Parrilla - S/ 17.00
- Hot Dog Clásico - S/ 8.00

### 🥤 Bebidas
- Inca Kola 500ml - S/ 5.00
- Coca-Cola 500ml - S/ 5.00
- Chicha Morada (Vaso) - S/ 7.00
- Jugo de Maracuyá (Vaso) - S/ 7.00
- Cebada (Vaso) - S/ 6.00

## 📁 Estructura del Proyecto

```
sistema-ventas-whatsapp/
├── images/                    # Imágenes de productos
│   ├── burger_clasica.avif
│   ├── burger_cheese.jpg
│   ├── alitas.jpg
│   ├── INKACOLA-300.png
│   └── ... (más imágenes)
├── index.html                 # Página principal
├── style.css                  # Estilos CSS
├── script.js                  # Lógica JavaScript
└── README.md                  # Documentación
```

## 🚀 Instalación y Uso

### Prerrequisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional para desarrollo)

### Instalación Local

1. **Clonar o descargar el repositorio**
```bash
git clone https://github.com/Crismandev/Sistema_Venta-Restaurant.git
cd Sistema_Venta-Restaurant
```

2. **Abrir en navegador**
```bash
# Opción 1: Abrir directamente
open index.html

# Opción 2: Servidor local con Python
python -m http.server 8000

# Opción 3: Servidor local con Node.js
npx serve .

# Opción 4: Live Server (VS Code Extension)
# Clic derecho en index.html > "Open with Live Server"
```

3. **Acceder a la aplicación**
- Navegador directo: Abrir `index.html`
- Servidor local: `http://localhost:8000`

### Configuración WhatsApp

Para personalizar el número de WhatsApp, editar en `script.js`:

```javascript
const phoneNumber = '+51904032964'; // Cambiar por tu número
```

## 💡 Funcionalidades Detalladas

### 🛒 Sistema de Carrito
- **Agregar productos**: Botón "+" en cada producto
- **Modificar cantidades**: Botones +/- en el carrito
- **Eliminar productos**: Botón de papelera
- **Cálculo automático**: Subtotales y total general
- **Contador visual**: Badge en el ícono del carrito

### 📱 Integración WhatsApp
- **Formato automático**: Mensaje estructurado con productos y precios
- **Información completa**: Nombre, cantidad, precio unitario y subtotal
- **Total calculado**: Suma automática del pedido
- **Apertura directa**: Link directo a WhatsApp Web/App

### 🔍 Sistema de Filtros
- **Filtro "Todos"**: Muestra todos los productos
- **Filtros por categoría**: Hamburguesas, Papas y Más, Bebidas, etc.
- **Navegación intuitiva**: Botones destacados para categoría activa
- **Actualización dinámica**: Grid de productos se actualiza instantáneamente

## 🎨 Personalización

### Colores del Tema
```css
:root {
    --primary-color: #FFB300;    /* Amarillo/naranja principal */
    --dark-bg: #101010;          /* Fondo oscuro */
    --card-bg: #1A1A1A;          /* Fondo de tarjetas */
    --text-color: #F5F5F5;       /* Texto principal */
    --text-muted: #A0A0A0;       /* Texto secundario */
    --border-color: #282828;     /* Bordes */
    --success-color: #25D366;    /* Verde WhatsApp */
}
```

### Agregar Nuevos Productos
En