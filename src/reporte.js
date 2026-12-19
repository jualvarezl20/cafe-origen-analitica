const ventas = require("./datos")

const {
    totalPorCiudad, unidadesPorProducto, topProductosPorValor,
    totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, valorVenta, ventasDelDia
} = require("./analitica")

const pesos = (valor) => "$" + Math.round(valor).toLocaleString("es-CO")

const capitalizar = (texto) => texto[0].toUpperCase() + texto.slice(1)

const fila = (etiqueta, valor) => console.log("  " + etiqueta.padEnd(28, ".") + String(valor).padStart(18))

const titulo = (texto) => {
    console.log("\n" + texto.toUpperCase())
    console.log("-".repeat(48))
}

console.log("=".repeat(48))
console.log("   CAFÉ ORIGEN · REPORTE DE VENTAS v0.1")
console.log("=".repeat(48))

titulo("1. Resumen general")
const mayor = ventaMayor(ventas)
fila("Registros", ventas.length)
fila("Total vendido", pesos(totalVendido(ventas)))
fila("Unidades vendidas", unidadesVendidas(ventas))
fila("Ticket promedio", pesos(ticketPromedio(ventas)))
fila("Venta mayor", `id ${mayor.id} · ${pesos(valorVenta(mayor))}`)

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
top3.forEach(([producto, total], posicion) => {
    fila(`${posicion + 1}. ${capitalizar(producto)}`, pesos(total))
})

function resumenDelDia(fecha) {
    const delDia = ventasDelDia(ventas, fecha)
    console.log(`\n  Día ${fecha}:`)
    if (delDia.length === 0) {
        console.log("    Sin ventas registradas ese día. Total: $0 · Unidades: 0 · Ticket: $0")
        return
    }
    fila("  Ventas del día", delDia.length)
    fila("  Total del día", pesos(totalVendido(delDia)))
    fila("  Unidades del día", unidadesVendidas(delDia))
    fila("  Ticket promedio del día", pesos(ticketPromedio(delDia)))
}

titulo("5. Resumen por día")
resumenDelDia("2026-09-05")
resumenDelDia("2026-09-10")

console.log("\n" + "=".repeat(48) + "\n")

