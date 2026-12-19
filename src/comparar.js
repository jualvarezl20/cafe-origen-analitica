const { generarVentas } = require("./generador")
const { catalogo, ventasDiarias } = require("./catalogo")
const {
    totalVendido, unidadesVendidas, ticketPromedio, ventaMayor, totalPorCiudad,
    unidadesPorProducto, topProductosPorValor, totalCiudadCadena, totalCiudadUnaPasada,
    clientesRecurrentes, clientesRecurrentesSet,
    comboRegaloBruto, comboRegalo, mejorSemanaBruta, mejorSemana
} = require("./analitica")

function analisisV01(ventas) {
    totalVendido(ventas)
    unidadesVendidas(ventas)
    ticketPromedio(ventas)
    ventaMayor(ventas)
    totalPorCiudad(ventas)
    unidadesPorProducto(ventas)
    topProductosPorValor(ventas, 3)
    totalCiudadCadena(ventas, "Medellín")
    clientesRecurrentes(ventas)
    comboRegaloBruto(catalogo, 87000)
    mejorSemanaBruta(ventasDiarias, 7)
}

function analisisV10(ventas) {
    totalVendido(ventas)
    unidadesVendidas(ventas)
    ticketPromedio(ventas)
    ventaMayor(ventas)
    totalPorCiudad(ventas)
    unidadesPorProducto(ventas)
    topProductosPorValor(ventas, 3)
    totalCiudadUnaPasada(ventas, "Medellín")
    clientesRecurrentesSet(ventas)
    comboRegalo(catalogo, 87000)
    mejorSemana(ventasDiarias, 7)
}

for (const n of [10000, 100000]) {
    const ventas = generarVentas(n)
    console.log("\nn = " + n)
    console.time("  v0.1")
    analisisV01(ventas)
    console.timeEnd("  v0.1")
    console.time("  v1.0")
    analisisV10(ventas)
    console.timeEnd("  v1.0")
}
console.log("")
