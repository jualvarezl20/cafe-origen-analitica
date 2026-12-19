function valorVenta(venta){
    return venta.cantidad*venta.precio
}

function totalVendido(ventas){
    let totalvendido=0
    for (const venta of ventas){
        totalvendido=totalvendido+valorVenta(venta)
    }
    return totalvendido
}

function unidadesVendidas(ventas){
    let totalunidades=0
    for (const venta of ventas){
        totalunidades=totalunidades+venta.cantidad
    }
    return totalunidades
}

function ventaMayor(ventas){
    if (ventas.length===0){
        return null
    }
    let ventamayor=valorVenta(ventas[0])
    let ventamayorindice=ventas[0]
    for (const venta of ventas){
        if (valorVenta(venta)>ventamayor){
            ventamayor=valorVenta(venta)
            ventamayorindice=venta
        }
    }
    return ventamayorindice
}

function ticketPromedio(ventas){
    let cantidadventas=0
    for (const venta of ventas){
        if (venta.cantidad>0){
            cantidadventas++
        }
    }
    if (cantidadventas===0){
        return 0
    }
    return totalVendido(ventas)/cantidadventas
}

function ventasPorCiudad(ventas, ciudad){
    let totalvendido=0
    for (const venta of ventas){
        if (venta.ciudad.trim().toLowerCase()===ciudad.trim().toLowerCase()){
            totalvendido=totalvendido+valorVenta(venta)
        }
    }
    return totalvendido
}

function normalizar(palabra){
    palabra=palabra.trim().toLowerCase()
    return palabra
}

const totalVendidoM=(ventas)=>ventas.map(venta=>valorVenta(venta)).reduce((totalvendido,totalporventa)=>totalvendido+totalporventa,0)

const unidadesVendidasM=(ventas)=>ventas.map(venta=>venta.cantidad).reduce((totalunidades,unidadesporventa)=>totalunidades+unidadesporventa,0)

const ventasPorCiudadM=(ventas,ciudad)=>ventas.filter(venta=>venta.ciudad.toLowerCase().trim()===ciudad.toLowerCase().trim()).reduce((totalporciudad,totalporventa)=>totalporciudad+valorVenta(totalporventa),0)

function totalPorCiudad(ventas){
    const totalCiudad={}
    for (const venta of ventas){
        const ciudad=normalizar(venta.ciudad)
        if (totalCiudad[ciudad]===undefined){
            totalCiudad[ciudad]=0
        }
        totalCiudad[ciudad]+=valorVenta(venta)
    }
    return totalCiudad
}

function unidadesPorProducto(ventas){
    const totalunidades={}
    for (const venta of ventas){
        const producto=normalizar(venta.producto)
        if (totalunidades[producto]===undefined){
            totalunidades[producto]=0
        }
        totalunidades[producto]+=venta.cantidad
    }
    return totalunidades
}

function topProductosPorValor(ventas,k){
    const totalporproducto={}
    for (const venta of ventas){
        const producto=normalizar(venta.producto)
        if (totalporproducto[producto]===undefined){
            totalporproducto[producto]=0
        }
        totalporproducto[producto]+=valorVenta(venta)
    }
    return Object.entries(totalporproducto).sort((a,b)=>b[1]-a[1]).slice(0,k)
}

function ventasDelDia(ventas,fecha){
    const ventaspordia=[]
    for (const venta of ventas){
        if (venta.fecha===fecha){
            ventaspordia.push(venta)
        }
    }
    return ventaspordia
}

function totalVendidoContado(ventas){
    const contadoroperaciones={operaciones:0}
    let totalvendido=0
    for (const venta of ventas){
        contadoroperaciones.operaciones++
        totalvendido=totalvendido+valorVenta(venta)
    }
    return contadoroperaciones
}

function ventaMayorContado(ventas){
    const contadoroperaciones={operaciones:0}
    let ventamayor=valorVenta(ventas[0])
    for (const venta of ventas){
        contadoroperaciones.operaciones++
        if (valorVenta(venta)>ventamayor){
            ventamayor=valorVenta(venta)
        }
        contadoroperaciones.operaciones++
    }
    return contadoroperaciones
}

function ventasPorCiudadContado(ventas, ciudad){
    const contadoroperaciones={operaciones:0}
    let totalvendido=0
    for (const venta of ventas){
        contadoroperaciones.operaciones++
        if (normalizar(venta.ciudad)===normalizar(ciudad)){
            totalvendido=totalvendido+valorVenta(venta)
        }
        contadoroperaciones.operaciones++
    }
    return contadoroperaciones
}

function primeraVenta(ventas){
    const contadoroperaciones={operaciones:0}
    const primera=ventas[0]
    contadoroperaciones.operaciones++
    return contadoroperaciones
}

function clientesRecurrentes(ventas){
    const recurrentes=[]
    for (let i=0;i<ventas.length;i++){
        for (let j=i+1;j<ventas.length;j++){
            if (ventas[i].cliente===ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)){
                recurrentes.push(ventas[i].cliente)
            }
        }
    }
    return recurrentes
}

const totalCiudadCadena=(ventas,ciudad)=>ventas.map(venta=>({...venta,ciudad:normalizar(venta.ciudad)})).filter(venta=>venta.ciudad===normalizar(ciudad)).reduce((totalporciudad,venta)=>totalporciudad+valorVenta(venta),0)

function totalCiudadUnaPasada(ventas, ciudad){
    let totalciudad=0
    for (const venta of ventas){
        if (normalizar(venta.ciudad)===normalizar(ciudad)){
            totalciudad+=valorVenta(venta)
        }
    }
    return totalciudad
}

function clientesRecurrentesSet(ventas){
    const vistos=new Set()
    const recurrentes=new Set()
    for (const venta of ventas){
        if (vistos.has(venta.cliente)){
            recurrentes.add(venta.cliente)
        }
        vistos.add(venta.cliente)
    }
    return [...recurrentes]
}

function comprasPorCliente(ventas){
    const compras=new Map()
    for (const venta of ventas){
        compras.set(venta.cliente,(compras.get(venta.cliente) || 0)+1)
    }
    const recurrentes=[]
    for (const [cliente,veces] of compras){
        if (veces>1){
            recurrentes.push(cliente)
        }
    }
    return recurrentes
}

function comboRegaloBruto(catalogo, valor){
    for (let i=0;i<catalogo.length;i++){
        for (let j=i+1;j<catalogo.length;j++){
            if (catalogo[i].precio+catalogo[j].precio===valor){
                return [catalogo[i].producto,catalogo[j].producto]
            }
        }
    }
    return null
}

function comboRegalo(catalogo, valor){
    const vistos=new Map()
    for (const item of catalogo){
        const falta=valor-item.precio
        if (vistos.has(falta)){
            return [vistos.get(falta),item.producto]
        }
        vistos.set(item.precio,item.producto)
    }
    return null
}

function productoEstrellaPorCiudad(ventas){
    const conteo=new Map()
    for (const venta of ventas){
        if (venta.cantidad>0){
            const ciudad=normalizar(venta.ciudad)
            if (!conteo.has(ciudad)){
                conteo.set(ciudad,new Map())
            }
            const productos=conteo.get(ciudad)
            productos.set(venta.producto,(productos.get(venta.producto) || 0)+1)
        }
    }
    const estrellas={}
    for (const [ciudad,productos] of conteo){
        let mejor=null
        let veces=0
        for (const [producto,cantidad] of productos){
            if (cantidad>veces){
                mejor=producto
                veces=cantidad
            }
        }
        estrellas[ciudad]=mejor
    }
    return estrellas
}

function primerClienteUnico(ventas){
    const compras=new Map()
    for (const venta of ventas){
        compras.set(venta.cliente,(compras.get(venta.cliente) || 0)+1)
    }
    for (const venta of ventas){
        if (compras.get(venta.cliente)===1){
            return venta.cliente
        }
    }
    return null
}

function mejorSemanaBruta(dias, k){
    if (dias.length<k){
        return null
    }
    let mejor=null
    for (let i=0;i<=dias.length-k;i++){
        let suma=0
        for (let j=i;j<i+k;j++){
            suma+=dias[j]
        }
        if (mejor===null || suma>mejor.total){
            mejor={total:suma,diaInicio:i+1}
        }
    }
    return mejor
}

function mejorSemana(dias, k){
    if (dias.length<k){
        return null
    }
    let suma=0
    for (let i=0;i<k;i++){
        suma+=dias[i]
    }
    let mejor={total:suma,diaInicio:1}
    for (let i=k;i<dias.length;i++){
        suma=suma+dias[i]-dias[i-k]
        if (suma>mejor.total){
            mejor={total:suma,diaInicio:i-k+2}
        }
    }
    return mejor
}

function parMasCercano(catalogo, presupuesto){
    const ordenados=[...catalogo].sort((a,b)=>a.precio-b.precio)
    let izq=0
    let der=ordenados.length-1
    let mejor=null
    while (izq<der){
        const suma=ordenados[izq].precio+ordenados[der].precio
        if (suma<=presupuesto){
            if (mejor===null || suma>mejor.total){
                mejor={productos:[ordenados[izq].producto,ordenados[der].producto],total:suma}
            }
            izq++
        } else {
            der--
        }
    }
    return mejor
}

module.exports={
    valorVenta,totalVendido,unidadesVendidas,ventaMayor,ticketPromedio,ventasPorCiudad,normalizar,
    totalVendidoM,unidadesVendidasM,ventasPorCiudadM,totalPorCiudad,unidadesPorProducto,topProductosPorValor,
    ventasDelDia,totalVendidoContado,ventaMayorContado,ventasPorCiudadContado,primeraVenta,
    clientesRecurrentes,totalCiudadCadena,totalCiudadUnaPasada,
    clientesRecurrentesSet,comprasPorCliente,
    comboRegaloBruto,comboRegalo,productoEstrellaPorCiudad,primerClienteUnico,
    mejorSemanaBruta,mejorSemana,parMasCercano
}
