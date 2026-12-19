# Informe de rendimiento · Café Origen v1.0

n es el número de ventas. Las complejidades salen del código de src/analitica.js. Los tiempos se midieron con ventas generadas por generarVentas(n), así que pueden cambiar un poco de un computador a otro, pero la proporción entre funciones se mantiene.

## 1. Tabla de complejidades

### Funciones del Día 1 y Día 2 (v0.1 y v0.2)

| Función | Qué hace | Tiempo | Espacio | Justificación |
|---|---|---|---|---|
| valorVenta | cantidad × precio | O(1) | O(1) | Una multiplicación |
| totalVendido | Suma el valor de las ventas | O(n) | O(1) | Un ciclo y un acumulador |
| unidadesVendidas | Suma las cantidades | O(n) | O(1) | Un ciclo y un acumulador |
| ventaMayor | Venta de mayor valor | O(n) | O(1) | Un ciclo con una comparación por vuelta (2n) |
| ticketPromedio | Total ÷ ventas válidas | O(n) | O(1) | Un ciclo para contar y otro dentro de totalVendido (2n) |
| ventasPorCiudad | Total de una ciudad | O(n) | O(1) | Un ciclo |
| totalVendidoM, unidadesVendidasM | Lo mismo con map y reduce | O(n) | O(n) | El map crea un arreglo de n elementos |
| ventasPorCiudadM | Lo mismo con filter y reduce | O(n) | O(k) | El filter crea un arreglo con las k ventas de la ciudad |
| totalPorCiudad | Total por cada ciudad | O(n) | O(c) | Un ciclo; una clave por ciudad |
| unidadesPorProducto | Unidades por producto | O(n) | O(p) | Un ciclo; una clave por producto |
| topProductosPorValor | Los k productos que más venden | O(n + p log p) | O(p) | Agrupa en un ciclo y ordena los p productos |
| ventasDelDia | Ventas de una fecha | O(n) | O(k) | Un ciclo; devuelve las ventas del día |
| totalVendidoContado, ventaMayorContado, ventasPorCiudadContado | Versiones que cuentan operaciones | O(n) | O(1) | Un ciclo y un contador |
| primeraVenta | Lee la primera venta | O(1) | O(1) | Acceso por posición |
| clientesRecurrentes | Clientes con más de una compra | O(n²) | O(n) | Dos ciclos anidados: n(n − 1)/2 comparaciones, más el includes |
| totalCiudadCadena | Total de una ciudad con map, filter y reduce | O(n) | O(n) | 3 recorridos seguidos y 2 arreglos intermedios |
| totalCiudadUnaPasada | Total de una ciudad en un ciclo | O(n) | O(1) | 1 recorrido, sin arreglos |
| generarVentas | Crea n ventas al azar | O(n) | O(n) | Un ciclo que llena un arreglo de n ventas |

### Funciones nuevas del Día 3 (v1.0)

| Función | Qué hace | Tiempo | Espacio | Justificación |
|---|---|---|---|---|
| clientesRecurrentesSet | Clientes recurrentes con Set | O(n) | O(n) | Un recorrido; has y add son O(1) |
| comprasPorCliente | Clientes recurrentes con Map | O(n) | O(n) | Un recorrido para contar y otro sobre los clientes |
| comboRegaloBruto | Dos productos que suman un valor, probando todos los pares | O(n²) | O(1) | Dos ciclos anidados |
| comboRegalo | Lo mismo con complemento en un Map | O(n) | O(n) | Un recorrido; pregunta por valor − precio en O(1) |
| productoEstrellaPorCiudad | Producto más frecuente por ciudad | O(n) | O(c · p) | Un recorrido contando con Map y luego los conteos |
| primerClienteUnico | Primer cliente con una sola compra | O(n) | O(n) | Dos recorridos seguidos (2n) |
| mejorSemanaBruta | Mejor bloque de k días sumando cada uno desde cero | O(n · k) | O(1) | Para cada inicio suma k días |
| mejorSemana | Lo mismo con ventana deslizante | O(n) | O(1) | Suma el día que entra y resta el que sale |
| parMasCercano | Dos productos lo más cerca del presupuesto sin pasarse | O(n log n) | O(n) | El sort cuesta n log n y los dos punteros n |

Ninguna función del reporte final es O(n²). Las versiones O(n²) (clientesRecurrentes, comboRegaloBruto) y la O(n · k) se dejaron solo para comparar.

## 2. Proyección para 1.000.000 de ventas

1.000.000 es 100 veces 10.000. Una función O(n) tarda unas 100 veces más, una O(n²) unas 10.000 veces más y una O(1) igual.

| Función | 10.000 ventas | 1.000.000 de ventas (aprox.) |
|---|---|---|
| valorVenta, primeraVenta | menos de 0,01 ms | igual |
| totalVendido, unidadesVendidas, ticketPromedio | 0,07 a 0,09 ms | 7 a 9 ms |
| ventaMayor | 0,34 ms | 34 ms |
| ventasPorCiudad, totalCiudadUnaPasada | 0,5 ms | 50 ms |
| totalPorCiudad, unidadesPorProducto, topProductosPorValor | 1,1 a 1,5 ms | 110 a 150 ms |
| clientesRecurrentesSet | 1,8 ms | 180 ms |
| clientesRecurrentes (original) | 471 ms | más de una hora |

Con la medición de 16.000 ventas del MiniReto 6 (1,034 s), la original tardaría 1,034 × (1.000.000 / 16.000)² ≈ 4.039 s, unos 67 minutos.

## 3. Riesgos (de mayor a menor)

1. clientesRecurrentes original: O(n²). Era la única que no escalaba (casi un minuto con 100.000 ventas). Ya se reemplazó en el reporte por clientesRecurrentesSet.
2. totalCiudadCadena: O(n) en tiempo pero O(n) en memoria, porque copia todas las ventas. Se reemplazó por totalCiudadUnaPasada.
3. Funciones con Set o Map (clientesRecurrentesSet, comprasPorCliente, comboRegalo, primerClienteUnico): son rápidas pero gastan memoria que crece con los clientes o productos.
4. parMasCercano: O(n log n) por el ordenamiento. Con un catálogo de 8 productos no pesa, pero sería lo primero en crecer si el catálogo fuera enorme.
5. El resto: O(n) con memoria O(1) o con pocas claves. Riesgo bajo.

## 4. Plan de optimización y resultado

En la v0.2 el plan era dejar de comparar cada venta con todas las demás y guardar los clientes ya vistos en una estructura que respondiera "¿ya lo vi?" en un paso. En la v1.0 se hizo con un Set (clientesRecurrentesSet) y con un Map (comprasPorCliente).

| n | Original | Set | Map |
|---|---|---|---|
| 1.000 | 5,2 ms | 0,26 ms | 0,21 ms |
| 10.000 | 471 ms | 1,8 ms | 1,4 ms |
| 100.000 | 57,969 s | 31,5 ms | 16 ms |

El costo es O(n) de memoria extra para guardar los clientes.

## 5. Comparación v0.1 vs v1.0

Con node src/comparar.js se responden las mismas preguntas del reporte final dos veces: una con las funciones de antes (clientesRecurrentes con ciclos anidados, totalCiudadCadena, comboRegaloBruto y mejorSemanaBruta) y otra con las optimizadas.

| Ventas | v0.1 | v1.0 | Mejora |
|---|---|---|---|
| 10.000 | 383 ms | 7,6 ms | unas 50 veces más rápido |
| 100.000 | 67,2 s | 77 ms | unas 870 veces más rápido |

El reporte completo de la v1.0 (node src/reporte.js 100000) muestra todas las secciones en unos 130 ms, muy por debajo del límite de 5 segundos.
