# Prototipo de la tienda en línea

Es un **prototipo para mostrar y probar el recorrido**, no la tienda real. Sale de los bocetos (estilo A) del proyecto Ferreteria.

- Productos, precios y existencias son de ejemplo. No hay conexión con Loggro ni pasarela de pagos.
- No hay servidor: el carrito, las ofertas y los pedidos se guardan solo en el navegador de quien lo usa. El botón **Reiniciar** lo deja como al principio.
- Lo que está entre [CORCHETES] lo entrega el almacén.
- El catálogo (`../index.html`) no se tocó.

## Cómo abrirlo

Desde la carpeta `catalogo-tableros`:

```
python -m http.server 8765
```

y abrir http://127.0.0.1:8765/tienda/

Necesita internet para las letras y para la vista 3D (three.js se carga de un CDN, igual que el catálogo).

## Qué hay

| Pantalla | Dirección |
|---|---|
| Inicio | `#/` |
| Buscar y filtrar (productos y tableros) | `#/buscar` |
| Ficha de producto | `#/producto/100245` |
| Ficha de tablero con vista 3D | `#/tablero/28` |
| Carrito y pedido para pagar en el local | `#/carrito` |
| Pago en línea simulado | `#/pago` (con algo en el carrito) |
| Código del pedido | `#/pedido/CC-4827` (después de generarlo) |
| Mis pedidos (cliente) | `#/mis-pedidos` |
| Panel: productos, ofertas | `#/panel` |
| Panel: pedidos y compras | `#/panel/pedidos` |

Publicado en https://datrocc.github.io/catalogo-tableros/tienda/ (GitHub Pages, rama `main`). Al cambiar un archivo hay que subir el número `?v=` de `index.html` para que los navegadores no usen la copia vieja.

Funciona de verdad dentro del navegador: buscar con sugerencias, filtrar, agregar al carrito desde cualquier tarjeta, generar el pedido con su código, ver «Mis pedidos», publicar u ocultar productos, crear y terminar ofertas, marcar pedidos como alistados o entregados. Los enlaces de WhatsApp van al número del almacén y «Cómo llegar» abre el mapa.

El pago en línea es una simulación: explica que ahí se abre la ventana de Wompi y deja escoger pago aprobado o rechazado, sin pedir datos de pago.

Solo muestra un aviso: subir fotos y Excel, actualizar desde Loggro, buzón, «Avísame» y guardar el código como imagen. El código QR es un dibujo. Las imágenes de los productos son dibujos hechos por código, no fotos.

## Archivos

- `index.html`, `tienda.css`, `app.js`: el prototipo.
- `tableros3d.js`: **copia** de los datos de tableros y del código 3D de `../index.html`, sacada con un guion. Si el catálogo cambia, hay que volver a sacarla (las líneas están anotadas al inicio del archivo). En la tienda real convendrá que ambos usen un solo archivo.
