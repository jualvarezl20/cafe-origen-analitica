const { generarVentas } = require("./generador")
const { generarDias } = require("./catalogo")
const {
    totalVendidoContado, ventaMayorContado, ventasPorCiudadContado, primeraVenta,
    clientesRecurrentes, clientesRecurrentesSet, comprasPorCliente,
    mejorSemanaBruta, mejorSemana
} = require("./analitica")

console.log("\nOperaciones por tamaño de entrada")
const resultadosmedir = []
for (const n of [100, 1000, 10000, 100000]) {
    const ventas = generarVentas(n)
    resultadosmedir.push({
        n: n,
        totalVendidoContado: totalVendidoContado(ventas).operaciones,
        ventaMayorContado: ventaMayorContado(ventas).operaciones,
        ventasPorCiudadContado: ventasPorCiudadContado(ventas, "Medellín").operaciones,
        primeraVenta: primeraVenta(ventas).operaciones
    })
}
console.table(resultadosmedir)

console.log("\nClientes recurrentes: original vs Set vs Map")
for (const n of [1000, 10000, 100000]) {
    const ventas = generarVentas(n)
    console.log("n = " + n)
    if (n <= 10000) {
        console.time("  original")
        clientesRecurrentes(ventas)
        console.timeEnd("  original")
    }
    console.time("  Set")
    clientesRecurrentesSet(ventas)
    console.timeEnd("  Set")
    console.time("  Map")
    comprasPorCliente(ventas)
    console.timeEnd("  Map")
}

console.log("\nMejor semana con 100.000 días")
const dias = generarDias(100000)
console.time("  fuerza bruta")
mejorSemanaBruta(dias, 7)
console.timeEnd("  fuerza bruta")
console.time("  ventana deslizante")
mejorSemana(dias, 7)
console.timeEnd("  ventana deslizante")
console.log("")
