const ventas = require("./datos")
const { generarVentas } = require("./generador")
const { catalogo, ventasDiarias, generarDias } = require("./catalogo")
const {
    totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad,
    totalVendidoM, unidadesVendidasM, ventasPorCiudadM,
    totalPorCiudad, topProductosPorValor, ventasDelDia,
    clientesRecurrentes, totalCiudadCadena, totalCiudadUnaPasada,
    clientesRecurrentesSet, comprasPorCliente,
    comboRegaloBruto, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
    mejorSemanaBruta, mejorSemana, parMasCercano
} = require("./analitica")

function comparar(nombre, obtenido, esperado) {
    let estado = "DIFERENTE"
    if (JSON.stringify(obtenido) === JSON.stringify(esperado)) {
        estado = "OK"
    }
    console.log("  " + estado.padEnd(10) + nombre + "  ->  " + JSON.stringify(obtenido) + " | " + JSON.stringify(esperado))
}

console.log("\n=== MiniReto 2 · Arreglo vacío ===")
comparar("totalVendido([])", totalVendido([]), 0)
comparar("unidadesVendidas([])", unidadesVendidas([]), 0)
comparar("ventasPorCiudad([])", ventasPorCiudad([], "Cali"), 0)
comparar("ventaMayor([])", ventaMayor([]), null)
comparar("ticketPromedio([])", ticketPromedio([]), 0)

console.log("\n=== MiniReto 3 · Ciclo vs método ===")
comparar("totalVendido", totalVendido(ventas), totalVendidoM(ventas))
comparar("unidadesVendidas", unidadesVendidas(ventas), unidadesVendidasM(ventas))
comparar("ventasPorCiudad Medellín", ventasPorCiudad(ventas, "Medellín"), ventasPorCiudadM(ventas, "Medellín"))
comparar("totalPorCiudad tiene 4 ciudades", Object.keys(totalPorCiudad(ventas)).length, 4)
const top3 = topProductosPorValor(ventas, 3)
comparar("top 3 por valor", [top3[0][0], top3[1][0], top3[2][0]], ["origen huila 500 g", "origen sierra 500 g", "prensa francesa"])
comparar("ventas conserva su orden", [ventas[0].id, ventas[ventas.length - 1].id], [1, 12])

console.log("\n=== MiniReto 4 · Errores de la gerente ===")
const conBogotaConEspacio = [...ventas, { id: 13, fecha: "2026-09-07", cliente: "C09", producto: "Molino manual", ciudad: "Bogotá ", cantidad: 1, precio: 120000 }]
let gruposBogota = 0
for (const ciudad of Object.keys(totalPorCiudad(conBogotaConEspacio))) {
    if (ciudad.includes("bogot")) {
        gruposBogota++
    }
}
comparar("Bogotá aparece una sola vez", gruposBogota, 1)
comparar("día sin ventas devuelve []", ventasDelDia(ventas, "2026-09-10"), [])
comparar("ticket de un día sin ventas", ticketPromedio(ventasDelDia(ventas, "2026-09-10")), 0)

console.log("\n=== MiniReto 6 · Clientes recurrentes ===")
comparar("clientesRecurrentes(ventas)", clientesRecurrentes(ventas), ["C01", "C02", "C03"])

console.log("\n=== MiniReto 7 · Cadena vs una pasada ===")
const ventas10000 = generarVentas(10000)
for (const ciudad of ["Medellín", "Bogotá", "Cali", "Pereira"]) {
    comparar("10.000 ventas, " + ciudad, totalCiudadCadena(ventas10000, ciudad), totalCiudadUnaPasada(ventas10000, ciudad))
}
comparar("datos del Día 1, Medellín", totalCiudadCadena(ventas, "Medellín"), totalCiudadUnaPasada(ventas, "Medellín"))

console.log("\n=== MiniReto 9 · Original vs Set vs Map ===")
comparar("Día 1: original vs Set", [...clientesRecurrentes(ventas)].sort(), [...clientesRecurrentesSet(ventas)].sort())
comparar("Día 1: original vs Map", [...clientesRecurrentes(ventas)].sort(), [...comprasPorCliente(ventas)].sort())
const ventas5000 = generarVentas(5000)
const original5000 = JSON.stringify([...clientesRecurrentes(ventas5000)].sort())
const set5000 = JSON.stringify([...clientesRecurrentesSet(ventas5000)].sort())
const map5000 = JSON.stringify([...comprasPorCliente(ventas5000)].sort())
console.log("  5.000 ventas: " + clientesRecurrentes(ventas5000).length + " clientes recurrentes")
comparar("5.000 ventas: original y Set dan los mismos clientes", original5000 === set5000, true)
comparar("5.000 ventas: original y Map dan los mismos clientes", original5000 === map5000, true)

console.log("\n=== MiniReto 10 · Combos y frecuencias ===")
comparar("combo 87.000", comboRegalo(catalogo, 87000), ["Origen Huila 500 g", "Origen Sierra 500 g"])
comparar("combo 87.000 bruto vs Map", comboRegaloBruto(catalogo, 87000), comboRegalo(catalogo, 87000))
comparar("combo 61.000", comboRegalo(catalogo, 61000), ["Origen Nariño 250 g", "Taza de cerámica"])
comparar("combo 10.000 sin solución", comboRegalo(catalogo, 10000), null)
comparar("combo con catálogo vacío", comboRegalo([], 87000), null)
comparar("producto estrella por ciudad", productoEstrellaPorCiudad(ventas), { "medellín": "Origen Huila 500 g", "bogotá": "Origen Nariño 250 g", "cali": "Prensa francesa", "pereira": "Origen Huila 500 g" })
comparar("producto estrella sin ventas", productoEstrellaPorCiudad([]), {})
comparar("primer cliente único", primerClienteUnico(ventas), "C04")
comparar("primer cliente único sin ventas", primerClienteUnico([]), null)

console.log("\n=== MiniReto 11 · Mejor semana y presupuesto ===")
comparar("septiembre: bruta vs ventana", mejorSemanaBruta(ventasDiarias, 7), mejorSemana(ventasDiarias, 7))
console.log("  mejor semana de septiembre: " + JSON.stringify(mejorSemana(ventasDiarias, 7)))
const dias100000 = generarDias(100000)
comparar("100.000 días: bruta vs ventana", mejorSemanaBruta(dias100000, 7), mejorSemana(dias100000, 7))
comparar("k mayor que los días", mejorSemana([300, 400], 7), null)
comparar("presupuesto 100.000", parMasCercano(catalogo, 100000), { productos: ["Filtros de papel x100", "Origen Huila 1 kg"], total: 97000 })
comparar("presupuesto 140.000", parMasCercano(catalogo, 140000), { productos: ["Origen Sierra 500 g", "Prensa francesa"], total: 140000 })
comparar("presupuesto 40.000 sin solución", parMasCercano(catalogo, 40000), null)

console.log("\nFin de la verificación.\n")
