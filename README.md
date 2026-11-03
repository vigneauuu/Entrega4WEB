# Interfaz de tienda — Entrega 4 Web

Proyecto académico de frontend para una tienda. Contiene páginas HTML y JavaScript para registro e inicio de sesión, catálogo y detalle de productos, carrito, compras, perfil de usuario y administración.

## Estructura

Los archivos están en [`misfetch.js/`](misfetch.js/). Cada página HTML usa su script correspondiente para comunicarse con la API.

## Estado

Entrega académica de 2024. El código contiene direcciones de API fijas, incluidas `localhost:3001` y una IP usada durante la entrega. Para ejecutarlo en otro entorno hay que revisar esas direcciones y disponer de la API compatible. No hay una demostración pública mantenida.

## Relación con la API

La entrega de backend está en [Entrega3WEB](https://github.com/vigneauuu/Entrega3WEB). Antes de usar ambas juntas hay que comprobar que las rutas, el formato de las respuestas y la autenticación coincidan.

Para revisar la interfaz, sirve `misfetch.js/` con un servidor estático y abre `products.html` o `auth.html`. No basta con abrir los HTML para obtener datos: las peticiones requieren una API disponible y una configuración CORS compatible. No se ha verificado una ejecución integrada durante esta revisión.
