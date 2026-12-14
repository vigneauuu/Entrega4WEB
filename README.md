# Interfaz de tienda — Entrega 4 Web

Proyecto académico de frontend para una tienda. Contiene páginas HTML y JavaScript para registro e inicio de sesión, catálogo y detalle de productos, carrito, compras, perfil de usuario y administración.

## Estructura

Los archivos están en [`misfetch.js/`](misfetch.js/). Cada página HTML usa su script correspondiente para comunicarse con la API.

## Tecnologías y flujo

HTML, CSS, JavaScript, Fetch API y Bootstrap 5.3.2 (cargado desde CDN en las páginas revisadas). El navegador solicita datos al backend Express y actualiza la interfaz con las respuestas.

| Pantalla | Función |
| --- | --- |
| `auth.html` | Formularios de registro e inicio de sesión. |
| `products.html` | Catálogo y detalle de productos, alimentados desde la API. |
| Carrito, perfil y administración | Flujos complementarios de la entrega, sujetos a la API y autenticación. |

## Estado

Entrega académica de 2024. El código contiene direcciones de API fijas, incluidas `localhost:3001` y una IP usada durante la entrega. Para ejecutarlo en otro entorno hay que revisar esas direcciones y disponer de la API compatible. No hay una demostración pública mantenida.

## Relación con la API

La entrega de backend está en [Entrega3WEB](https://github.com/vigneauuu/Entrega3WEB). Antes de usar ambas juntas hay que comprobar que las rutas, el formato de las respuestas y la autenticación coincidan.

Para revisar la interfaz, sirve `misfetch.js/` con un servidor estático y abre `products.html` o `auth.html`. Desde la raíz del repositorio puedes usar `python3 -m http.server 8080 --bind 127.0.0.1 --directory misfetch.js` y abrir `http://localhost:8080/products.html`. Revisa las URLs de la API en los scripts antes de intentar iniciar sesión o cargar productos. El catálogo usa ahora `http://localhost:3001/api` y abre los detalles con `products.html?id=…`. Se corrigieron el enlace al catálogo y los identificadores de registro/login; las otras pantallas todavía requieren revisar sus URLs y contratos. El catálogo inserta datos como texto en el DOM, no como HTML recibido de la API. No basta con abrir los HTML para obtener datos: las peticiones requieren una API disponible y una configuración CORS compatible. No se ha verificado una ejecución integrada durante esta revisión.
