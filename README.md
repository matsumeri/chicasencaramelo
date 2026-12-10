# Chicas en caramelo — Sitio estático

Estructura inicial del sitio con calculadora de embarazo, testimonios, infografías y contacto por WhatsApp.

Para ver localmente, coloca la carpeta en tu servidor (ej. XAMPP htdocs) y abre `index.html` en el navegador.

- WhatsApp: el link ya está configurado con el número `+56929666618` y el texto por defecto: "Me interesa el tratamiento e información del mismo".
- Imágenes: se añadieron placeholders SVG en `assets/` (`infografia1.svg`, `infografia2.svg`, `infografia3.svg`) — reemplázalos por tus diseños cuando quieras.

Colores usados: `#CBD83B`, `#A88AED`, `#FFFEEC`.

El botón «Ver producto» abre un reproductor con dos opciones. «Caja y blíster» se selecciona al abrir y «Blíster abierto» carga el segundo video. Si el navegador bloquea la reproducción automática, se pueden usar los controles. El video se pausa al cerrar el diálogo.

## Comprobantes de envío

La galería en `index.html`, debajo de los testimonios, usa las imágenes de `assets/img/Voucher/` ordenadas por fecha de envío, de la más reciente a la más antigua. Cada tarjeta muestra la localidad al pasar el cursor o recibir foco; en celulares queda visible. Un clic, Enter o la barra espaciadora amplía el comprobante. Se cierra con el botón, Escape o un clic fuera de la imagen.

Para agregar un comprobante, añade una tarjeta `.voucher-card` siguiendo las existentes, en la posición correspondiente a su fecha de envío. Usa como localidad el texto del nombre del archivo anterior al primer número, tanto en la etiqueta visible como en los atributos accesibles. Conserva el nombre completo del archivo en `src`, codificando espacios y caracteres acentuados para la URL.

Los testimonios de `assets/img/testimonios/` se listan en `index.html`. Los tres archivos cuyo nombre empieza por `20261109` van primero, en orden descendente por nombre; los testimonios anteriores conservan su orden porque no indican su fecha. Para futuros testimonios, coloca cada imagen según su fecha cuando esta se conozca.

Antes de publicar imágenes nuevas, oculta los datos personales y números de seguimiento que no quieras hacer públicos.