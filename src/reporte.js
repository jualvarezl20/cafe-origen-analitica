const datosDia1 = require("./datos")
const { generarVentas } = require("./generador")
const { catalogo, ventasDiarias } = require("./catalogo")
const {
    totalPorCiudad, unidadesPorProducto, topProductosPorValor,
    totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, valorVenta, ventasDelDia,
    clientesRecurrentesSet, productoEstrellaPorCiudad, comboRegalo, primerClienteUnico, mejorSemana
} = require("./analitica")

const n = Number(process.argv[2])
let ventas = datosDia1
if (n > 0) {
    ventas = generarVentas(n)
}

console.time("Tiempo del reporte")

const pesos = (valor) => "$" + Math.round(valor).toLocaleString("es-CO")

const capitalizar = (texto) => texto[0].toUpperCase() + texto.slice(1)

const fila = (etiqueta, valor) => console.log("  " + etiqueta.padEnd(28, ".") + String(valor).padStart(22))

const titulo = (texto) => {
    console.log("\n" + texto.toUpperCase())
    console.log("-".repeat(52))
}

console.log("=".repeat(52))
console.log("   CAFÉ ORIGEN · REPORTE DE VENTAS v1.0")
if (n > 0) {
    console.log("   Datos: " + n + " ventas generadas")
} else {
    console.log("   Datos: muestra del Día 1")
}
console.log("=".repeat(52))

titulo("1. Resumen general")
const mayor = ventaMayor(ventas)
fila("Registros", ventas.length)
fila("Total vendido", pesos(totalVendido(ventas)))
fila("Unidades vendidas", unidadesVendidas(ventas))
fila("Ticket promedio", pesos(ticketPromedio(ventas)))
if (mayor !== null) {
    fila("Venta mayor", "id " + mayor.id + " · " + pesos(valorVenta(mayor)))
}

titulo("2. Ventas por ciudad")
const ciudades = Object.entries(totalPorCiudad(ventas)).sort((a, b) => b[1] - a[1])
for (const [ciudad, total] of ciudades) {
    fila(capitalizar(ciudad), pesos(total))
}

titulo("3. Unidades por producto")
const productos = Object.entries(unidadesPorProducto(ventas)).sort((a, b) => b[1] - a[1])
for (const [producto, unidades] of productos) {
    fila(capitalizar(producto), unidades + " und")
}

titulo("4. Top 3 productos por valor")
const top3 = topProductosPorValor(ventas, 3)
let posicion = 1
for (const [producto, total] of top3) {
    fila(posicion + ". " + capitalizar(producto), pesos(total))
    posicion++
}

function resumenDelDia(fecha) {
    const delDia = ventasDelDia(ventas, fecha)
    console.log("\n  Día " + fecha + ":")
    if (delDia.length === 0) {
        console.log("    Sin ventas ese día. Total: $0 · Unidades: 0 · Ticket: $0")
        return
    }
    fila("  Ventas del día", delDia.length)
    fila("  Total del día", pesos(totalVendido(delDia)))
    fila("  Unidades del día", unidadesVendidas(delDia))
    fila("  Ticket promedio del día", pesos(ticketPromedio(delDia)))
}

titulo("5. Resumen por día")
resumenDelDia("2026-09-05")
resumenDelDia("2026-10-01")

titulo("6. Clientes recurrentes")
const recurrentes = clientesRecurrentesSet(ventas)
fila("Clientes recurrentes", recurrentes.length)
fila("Primeros", recurrentes.slice(0, 3).join(", "))

titulo("7. Producto estrella por ciudad")
const estrellas = Object.entries(productoEstrellaPorCiudad(ventas))
for (const [ciudad, producto] of estrellas) {
    fila(capitalizar(ciudad), producto)
}

titulo("8. Combo para tarjeta de $87.000")
const combo = comboRegalo(catalogo, 87000)
if (combo === null) {
    console.log("  No hay dos productos que sumen $87.000")
} else {
    fila("Producto 1", combo[0])
    fila("Producto 2", combo[1])
}

titulo("9. Cliente para cupón de regreso")
const clienteCupon = primerClienteUnico(ventas)
if (clienteCupon === null) {
    console.log("  Todos los clientes compraron más de una vez")
} else {
    fila("Primer cliente con una compra", clienteCupon)
}

titulo("10. Mejor semana de septiembre")
const semana = mejorSemana(ventasDiarias, 7)
fila("Empieza el día", semana.diaInicio)
fila("Total de la semana", pesos(semana.total * 1000))

console.log("\n" + "=".repeat(52))
console.timeEnd("Tiempo del reporte")
console.log("")
