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

Otros casos que fui probando en los siguientes retos: arreglo vacío, un día sin ventas, un valor de tarjeta sin combinación posible, k mayor que la cantidad de días y un presupuesto que no alcanza para ningún par. Todos están probados en verificar.js.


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


# MiniReto 5

## Predicción

totalVendido: n operaciones, una por cada venta.
ventaMayor: 2n operaciones, porque en cada venta la visito y la comparo.
ventasPorCiudad: 2n operaciones, por la misma razón.
primeraVenta: 1 operación, solo lee la primera posición.

## Resultado con medir.js

| n | totalVendido | ventaMayor | ventasPorCiudad | primeraVenta |
|---|---|---|---|---|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

La predicción coincidió. Cuando n se multiplica por 10, las operaciones también se multiplican por 10, menos en primeraVenta que siempre es 1.

## Big O

- totalVendido: O(n), un solo ciclo.
- ventaMayor: 2n, pero se quitan las constantes y queda O(n).
- ventasPorCiudad y totalPorCiudad: O(n), un solo recorrido. Guardar en el objeto es O(1).
- primeraVenta: O(1), no depende de cuántas ventas haya.


# MiniReto 6

Tiempos de clientesRecurrentes:

| n | Tiempo | Comparado con el anterior |
|---|---|---|
| 1.000 | 4,5 ms | — |
| 2.000 | 17,071 ms | 3,8 veces |
| 4.000 | 62,436 ms | 3,7 veces |
| 8.000 | 295,699 ms | 4,7 veces |
| 16.000 | 1,034 s | 3,5 veces |

Cada vez que duplico n el tiempo se multiplica más o menos por 4, que es lo que pasa en una función O(n²). Tiene sentido porque hay dos ciclos anidados: con 5 ventas se hacen 4 + 3 + 2 + 1 = 10 comparaciones, y en general son n(n − 1)/2.

Para predecir usé la primera medición: Tiempo(n) = (n/1000)² × 4,5 ms.
- Tiempo(100.000) = 45 s. En consola dio 57,969 s.
- Tiempo(1.000.000) = 4.500 s, unos 75 minutos.

El includes también pesa, porque cada vez que dos clientes coinciden vuelve a recorrer la lista de recurrentes para ver si ya estaba. Por eso con muchos datos tarda más de lo que da la cuenta.

Conclusión para la gerente: el reporte de clientes recurrentes compara cada venta con todas las demás, entonces cuando el historial se duplica el trabajo se multiplica por cuatro. Con pocos miles de ventas responde rápido, pero con 100.000 tarda casi un minuto y con un millón pasaría de una hora. El problema es la forma del algoritmo, no el computador.


# MiniReto 7

Comparé dos formas de sacar el total de una ciudad:
- totalCiudadCadena: map, filter y reduce. Hace 3 recorridos y crea 2 arreglos intermedios.
- totalCiudadUnaPasada: un solo for...of que normaliza, compara y suma. No crea arreglos.

Con 10.000 ventas generadas las dos dan el mismo valor en las cuatro ciudades.

Las dos son O(n) en tiempo, porque los recorridos de la cadena van uno después del otro y se suman (3n), y las constantes se quitan. La diferencia está en la memoria: la cadena es O(n) porque copia las ventas en el map, y la de una pasada es O(1).

Me quedo con totalCiudadUnaPasada para el motor. Gasta menos memoria y sigue siendo fácil de leer.

Memoria de las demás funciones:
- O(1): valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, totalCiudadUnaPasada y las versiones contadas.
- O(n): totalVendidoM, unidadesVendidasM, ventasPorCiudadM, totalCiudadCadena, ventasDelDia, clientesRecurrentes y generarVentas, porque crean arreglos que crecen con los datos.
- Depende de cuántas ciudades o productos haya: totalPorCiudad, unidadesPorProducto y topProductosPorValor.


# MiniReto 8

El informe de rendimiento está en RENDIMIENTO.md. Ahí está la tabla con la complejidad de cada función, la proyección a 1.000.000 de ventas, los riesgos y el plan para optimizar clientesRecurrentes.

En resumen, todo el motor es O(n) u O(1) menos clientesRecurrentes, que es O(n²). Ese es el mayor riesgo. La idea para mejorarla es guardar los clientes que ya vi en una estructura que me diga en un paso si ya lo vi, en vez de volver a recorrer las ventas.


# MiniReto 9

## Método de resolución

Entender: entra la lista de ventas y debe salir la lista de clientes que compraron más de una vez, sin repetirlos. La restricción es que con 100.000 ventas responda en menos de un segundo.

Ejemplos: con la muestra del Día 1 deben salir C01, C02 y C03. Con una lista vacía, una lista vacía. Si nadie repite, una lista vacía.

Fuerza bruta: es la versión que ya tenía, comparar cada venta con todas las demás. Es O(n²).

Optimizar: lo que se repite es preguntar una y otra vez si un cliente aparece de nuevo. Si guardo los clientes que ya vi en un Set, la pregunta "¿ya lo vi?" se responde en O(1).

Implementar:
- clientesRecurrentesSet: recorro las ventas una vez. Si el cliente ya está en vistos, lo agrego a recurrentes (otro Set, para que no se repita). Después lo agrego a vistos.
- comprasPorCliente: cuento con un Map cuántas compras tiene cada cliente y al final saco los que tienen más de una.

Probar: en verificar.js las tres versiones dan los mismos clientes con la muestra del Día 1 y con 5.000 ventas generadas. Como el orden puede cambiar, comparo las listas ordenadas.

## Tiempos

| n | Original | Set | Map |
|---|---|---|---|
| 1.000 | 5,2 ms | 0,26 ms | 0,21 ms |
| 10.000 | 471 ms | 1,8 ms | 1,4 ms |
| 100.000 | 57,969 s (MiniReto 6) | 31,5 ms | 16 ms |

La original crece de forma cuadrática: de 1.000 a 10.000 se demora unas 90 veces más. Las de Set y Map crecen lineal, más o menos 10 veces cada vez que n se multiplica por 10, y con 100.000 ventas quedan muy por debajo de un segundo.

## Tiempo y memoria

Las dos versiones nuevas son O(n) en tiempo, pero gastan O(n) de memoria extra porque guardan los clientes en el Set o en el Map. Antes casi no usaba memoria pero se demoraba muchísimo. Aquí cambio memoria por tiempo, y vale la pena porque la memoria que se gasta es una entrada por cliente.


# MiniReto 10

## Combo de regalo

Fuerza bruta (comboRegaloBruto): pruebo todos los pares de productos hasta encontrar dos que sumen el valor. Es O(n²).

Versión optimizada (comboRegalo): para cada producto calculo cuánto falta (valor − precio) y pregunto en un Map si ya vi un producto con ese precio. Si sí, devuelvo los dos. Si no, guardo el precio. Recorre el catálogo una sola vez, O(n).

Traza con 87.000:

| Producto | Precio | Falta | ¿Está en el Map? | Map después |
|---|---|---|---|---|
| Origen Nariño 250 g | 26000 | 61000 | No | 26000 |
| Origen Huila 500 g | 42000 | 45000 | No | 26000, 42000 |
| Origen Sierra 500 g | 45000 | 42000 | Sí | devuelve Huila 500 g y Sierra 500 g |

Pruebas: 87.000 da Origen Huila 500 g y Origen Sierra 500 g, 61.000 da Origen Nariño 250 g y Taza de cerámica, y 10.000 da null porque no hay combinación. Con el catálogo vacío también da null.

## Producto estrella por ciudad

Uso un Map por ciudad y, dentro, otro Map que cuenta cuántas veces aparece cada producto. No cuento las ventas con cantidad 0. Después busco el más frecuente de cada ciudad.

Regla de desempate: si dos productos tienen el mismo conteo, se queda el que apareció primero en las ventas, porque solo cambio el mejor cuando encuentro uno con más apariciones. Pasa en Cali: Prensa francesa y Origen Sierra 500 g aparecen una vez cada uno y queda Prensa francesa.

Resultado con la muestra: Medellín Origen Huila 500 g, Bogotá Origen Nariño 250 g, Cali Prensa francesa y Pereira Origen Huila 500 g.

## Primer cliente único

Hago dos recorridos. En el primero cuento con un Map las compras de cada cliente. En el segundo recorro las ventas en orden y devuelvo el primer cliente que tenga 1. Con la muestra da C04. Si todos repiten o la lista está vacía devuelve null.

## Complejidad

- comboRegalo: O(n) en tiempo y O(n) en memoria por el Map.
- productoEstrellaPorCiudad: O(n). Recorro las ventas una vez y luego los conteos, que son pocos.
- primerClienteUnico: O(n), son dos recorridos seguidos (2n).


# MiniReto 11

## Mejor semana

Fuerza bruta (mejorSemanaBruta): para cada día de inicio sumo los k días desde cero. Es O(n·k).

Ventana deslizante (mejorSemana): sumo la primera semana y después, en cada paso, sumo el día que entra y resto el que sale. Es O(n).

Primeras tres posiciones de la ventana (k = 7, en miles):

| Ventana | Días | Cálculo | Total |
|---|---|---|---|
| 1 | 1 al 7 | 320 + 410 + 280 + 390 + 510 + 620 + 700 | 3230 |
| 2 | 2 al 8 | 3230 − 320 + 300 | 3210 |
| 3 | 3 al 9 | 3210 − 410 + 290 | 3090 |

La mejor semana de septiembre empieza el día 24 y suma 3.670 (3.670.000 pesos). Las dos versiones dan lo mismo con septiembre y con 100.000 días generados. Con 100.000 días y k = 7 la fuerza bruta tardó 1,98 ms y la ventana 1,36 ms. La diferencia es poca porque k es pequeño; si k fuera más grande, la fuerza bruta se demoraría mucho más.

Caso borde: si k es mayor que la cantidad de días, devuelve null.

## Presupuesto exacto

parMasCercano ordena los precios de menor a mayor y pone un puntero al inicio y otro al final. Si la suma no pasa el presupuesto, la guardo si es la mejor hasta ahora y muevo el izquierdo para buscar una suma más grande. Si se pasa, muevo el derecho para bajarla.

Traza con 100.000 (precios en miles: 18, 26, 35, 42, 45, 79, 95, 120):

| izq | der | Suma | ¿Pasa el presupuesto? | Qué hago | Mejor |
|---|---|---|---|---|---|
| 18 | 120 | 138 | Sí | muevo der | — |
| 18 | 95 | 113 | Sí | muevo der | — |
| 18 | 79 | 97 | No | guardo y muevo izq | 97 |
| 26 | 79 | 105 | Sí | muevo der | 97 |
| 26 | 45 | 71 | No | muevo izq | 97 |
| 35 | 45 | 80 | No | muevo izq | 97 |
| 42 | 45 | 87 | No | muevo izq | 97 |

Se cruzan los punteros y termina. El mejor par es Filtros de papel x100 y Origen Huila 1 kg por 97.000. Con 140.000 da Origen Sierra 500 g y Prensa francesa por 140.000 justos, y con 40.000 da null porque ni los dos más baratos (18.000 + 26.000) alcanzan.

## Complejidad

- mejorSemana: O(n) en tiempo y O(1) en memoria.
- mejorSemanaBruta: O(n·k).
- parMasCercano: los dos punteros son O(n), pero antes hay que ordenar, que es O(n log n), entonces en total queda O(n log n). En memoria es O(n) por la copia ordenada.


# MiniReto 12

El reporte final (reporte.js) ya usa las versiones optimizadas y tiene secciones nuevas: clientes recurrentes, producto estrella por ciudad, combo para la tarjeta de $87.000, cliente para el cupón y mejor semana. Se puede correr con la muestra (node src/reporte.js) o con ventas generadas (node src/reporte.js 100000). Con 100.000 ventas tarda unos 130 ms.

Para comparar las versiones hice comparar.js, que responde las mismas preguntas con las funciones viejas y con las nuevas:

| Ventas | v0.1 | v1.0 |
|---|---|---|
| 10.000 | 383 ms | 7,6 ms |
| 100.000 | 1 min 7 s | 77 ms |

Casi todo el tiempo de la v0.1 se va en clientesRecurrentes con los ciclos anidados. Más detalle en RENDIMIENTO.md.

## Resumen de la semana

| MiniReto | Qué hice | Estrategia |
|---|---|---|
| 1 | Repositorio, datos y casos borde | Revisar los datos antes de programar |
| 2 | Indicadores con ciclos y manejo del arreglo vacío | Recorrer y acumular |
| 3 | Las mismas funciones con map, filter y reduce, agrupaciones y ranking | Objetos como diccionario y sort |
| 4 | Reporte v0.1 y depuración de dos errores | Normalizar textos y validar antes de dividir |
| 5 | Generador de datos y conteo de operaciones | Medir y clasificar con Big O |
| 6 | Medición de clientesRecurrentes | Detectar el O(n²) con tiempos reales |
| 7 | Cadena de métodos vs una pasada | Comparar tiempo y memoria |
| 8 | Informe de rendimiento v0.2 | Ordenar riesgos y plan de mejora |
| 9 | Clientes recurrentes en O(n) | Set y Map en vez de ciclos anidados |
| 10 | Combo de regalo, producto estrella y cliente único | Complemento y conteo de frecuencias |
| 11 | Mejor semana y presupuesto | Ventana deslizante y dos punteros |
| 12 | Reporte v1.0, comparación y documentación | Integrar todo |

Lo que más me sirvió fue empezar por la fuerza bruta y después preguntarme qué estaba recalculando una y otra vez. En casi todos los casos la respuesta fue guardar lo que ya había visto en un Set o en un Map.
