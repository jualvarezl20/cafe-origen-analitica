# Bitácora · Café Origen

# MiniReto 1

## Diccionario de datos

| Propiedad | Tipo | Significado | Ejemplo |
|---|---|---|---|
| id | number | Número de la venta | 1 |
| fecha | string | Fecha de la venta | 2026-09-01 |
| cliente | string | Código del cliente | C01 |
| producto | string | Producto vendido | Origen Huila 500 g |
| ciudad | string | Ciudad de la venta | Medellín |
| cantidad | number | Cantidad de productos | 2 |
| precio | number | Precio del producto | 42000 |

## Casos borde detectados

Caso borde 1: la venta con id 5 tiene la ciudad escrita "medellín " con m minúscula y un espacio al final. Si comparo el texto tal cual, Medellín sale como dos ciudades. Lo manejo normalizando con trim() y toLowerCase() antes de comparar o agrupar.

Caso borde 2: la venta con id 8 tiene cantidad 0. Su valor es 0, así que no cambia el total, pero no la cuento como venta válida en el ticket promedio ni en el producto estrella.

Caso borde 3: varios clientes se repiten (C01 compra 3 veces, C02 y C03 2 veces). No es un error, son clientes que vuelven a comprar, y más adelante eso es justo lo que se analiza en clientes recurrentes.



# MiniReto 2

## Pseudocódigo de cada indicador

valorVenta
- Entrada: una venta.
- Proceso: multiplico cantidad por precio.
- Salida: el valor de esa venta.

totalVendido
- Entrada: la lista de ventas.
- Proceso: creo un acumulador en 0, recorro las ventas y le sumo valorVenta de cada una.
- Salida: el total vendido.

unidadesVendidas
- Entrada: la lista de ventas.
- Proceso: creo un acumulador en 0 y le sumo la cantidad de cada venta.
- Salida: el total de unidades.

ventaMayor
- Entrada: la lista de ventas.
- Proceso: si la lista está vacía devuelvo null. Si no, tomo la primera venta como la mayor y la comparo con las demás; si encuentro una con más valor, la guardo.
- Salida: la venta completa con mayor valor.

ticketPromedio
- Entrada: la lista de ventas.
- Proceso: cuento las ventas con cantidad mayor a 0. Si no hay ninguna devuelvo 0. Si hay, divido totalVendido entre ese conteo.
- Salida: el ticket promedio.

ventasPorCiudad
- Entrada: la lista de ventas y una ciudad.
- Proceso: recorro las ventas, normalizo la ciudad de cada una y la comparo con la ciudad buscada (también normalizada). Si coinciden, sumo valorVenta.
- Salida: el total de esa ciudad.

## Pruebas con arreglo completo, vacío y un elemento

| Función | Arreglo completo | Arreglo vacío | Un elemento (venta 1) |
|---|---|---|---|
| valorVenta | 84000 (venta 1) | no aplica, recibe una venta | 84000 |
| totalVendido | 985000 | 0 | 84000 |
| unidadesVendidas | 21 | 0 | 2 |
| ventaMayor | venta con id 10 | null | la misma venta |
| ticketPromedio | 89545,45 | 0 | 84000 |
| ventasPorCiudad (Medellín) | 356000 | 0 | 84000 |

Al principio ventaMayor se rompía con el arreglo vacío porque leía ventas[0], que es undefined, y ticketPromedio daba NaN porque dividía 0 entre 0. Decidí que ventaMayor devuelva null (no hay venta que mostrar) y que ticketPromedio devuelva 0 (si no hay ventas no hay ticket). Ya quedó corregido en el código.

## Traza de totalVendido

| Vuelta | id | cantidad × precio | valorVenta | total |
|---|---|---|---|---|
| 1 | 1 | 2 × 42000 | 84000 | 84000 |
| 2 | 2 | 1 × 26000 | 26000 | 110000 |
| 3 | 3 | 1 × 95000 | 95000 | 205000 |
| 4 | 4 | 1 × 42000 | 42000 | 247000 |
| 5 | 5 | 3 × 45000 | 135000 | 382000 |
| 6 | 6 | 2 × 26000 | 52000 | 434000 |
| 7 | 7 | 1 × 120000 | 120000 | 554000 |
| 8 | 8 | 0 × 42000 | 0 | 554000 |
| 9 | 9 | 2 × 45000 | 90000 | 644000 |
| 10 | 10 | 4 × 42000 | 168000 | 812000 |
| 11 | 11 | 1 × 95000 | 95000 | 907000 |
| 12 | 12 | 3 × 26000 | 78000 | 985000 |

A mano da 985000 y el programa también.

## Traza de ventasPorCiudad con Medellín

Solo suman las ventas 1, 4, 5 y 11: 84000 + 42000 + 135000 + 95000 = 356000. La venta 5 entra gracias a trim() y toLowerCase(). El programa da 356000.


# MiniReto 3

Para pasar del ciclo a los métodos me hice las mismas preguntas en cada función: qué recorro, qué filtro, qué transformo, qué acumulo y cómo agrupo.

- totalVendidoM: con map convierto cada venta en su valor y con reduce los sumo desde 0.
- unidadesVendidasM: con map saco la cantidad de cada venta y con reduce la sumo.
- ventasPorCiudadM: con filter dejo solo las ventas de la ciudad (normalizada) y con reduce sumo su valor.
- totalPorCiudad: recorro las ventas y uso un objeto como diccionario, la clave es la ciudad normalizada. Si la clave no existe la creo en 0 y luego sumo.
- unidadesPorProducto: igual que la anterior pero la clave es el producto y sumo cantidades.
- topProductosPorValor: agrupo el valor por producto, convierto el objeto en lista con Object.entries, ordeno de mayor a menor con sort y me quedo con los primeros k con slice.

Comprobé en verificar.js que las versiones con ciclo y con métodos dan lo mismo (985000, 21 y 356000), que totalPorCiudad da 4 ciudades sin repetir, que el top 3 es Origen Huila 500 g, Origen Sierra 500 g y Prensa francesa, y que el arreglo ventas no cambia de orden después de usar sort, porque el sort se hace sobre la lista nueva que crea Object.entries.


# MiniReto 4

## Reporte v0.1

El reporte muestra resumen general, ventas por ciudad, unidades por producto, top 3 por valor y el resumen de un día con ventas y otro sin ventas. Con la muestra da: total $985.000, 21 unidades, ticket $89.545, venta mayor id 10 ($168.000), Medellín $356.000, Bogotá $276.000, Cali $185.000 y Pereira $168.000.

## Depuración de los errores de la gerente

Error 1: Bogotá aparecía dos veces.
- Síntoma: en el total por ciudad salían dos grupos de Bogotá.
- Causa: la ciudad venía escrita como "Bogotá" y "Bogotá " y se agrupaba sin normalizar, entonces eran dos claves distintas.
- Prueba: en verificar.js agregué una venta con "Bogotá " y conté los grupos. Da 1.
- Corrección: totalPorCiudad usa la ciudad con trim() y toLowerCase() como clave.

Error 2: el ticket promedio daba NaN en un día sin ventas.
- Síntoma: al pedir el resumen del 10 de septiembre el ticket salía NaN.
- Causa: ventasDelDia devuelve [] y ticketPromedio dividía 0 entre 0.
- Prueba: ticketPromedio(ventasDelDia(ventas, "2026-09-10")).
- Corrección: si no hay ventas válidas, ticketPromedio devuelve 0. Además el reporte revisa si el día tiene ventas antes de calcular.
