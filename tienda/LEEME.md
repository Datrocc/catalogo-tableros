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
| Código del pedido | `#/pedido/CC-4827` (después de generarlo) |
| Panel: productos, ofertas | `#/panel` |
| Panel: pedidos y compras | `#/panel/pedidos` |

Funciona de verdad dentro del navegador: buscar, filtrar, agregar al carrito, generar el pedido con su código, publicar u ocultar productos, crear y terminar ofertas, marcar pedidos como alistados o entregados.

Solo muestra un aviso: pago en línea, subir fotos y Excel, actualizar desde Loggro, mapa, buzón, «Avísame» y guardar el código como imagen. El código QR es un dibujo.

## Archivos

- `index.html`, `tienda.css`, `app.js`: el prototipo.
- `tableros3d.js`: **copia** de los datos de tableros y del código 3D de `../index.html`, sacada con un guion. Si el catálogo cambia, hay que volver a sacarla (las líneas están anotadas al inicio del archivo). En la tienda real convendrá que ambos usen un solo archivo.
