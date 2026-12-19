# Café Origen · Motor de analítica

Motor de analítica de ventas para Café Origen, una tostadora de café de especialidad de Medellín. Es el proyecto de la Semana 1 de Algoritmia 2 en Riwi, hecho en JavaScript con Node.js.

El motor lee el historial de ventas y responde preguntas de negocio por consola. También trae herramientas para medir qué tan rápido responde cuando los datos crecen.

**Versión actual: v1.0**

## Cómo ejecutarlo

Necesitas Node.js y Git.

```bash
git clone https://github.com/jualvarezl20/cafe-origen-analitica.git
cd cafe-origen-analitica
```

| Comando | Qué hace |
|---|---|
| `node src/reporte.js` | Reporte completo con las 12 ventas de la muestra |
| `node src/reporte.js 100000` | Reporte completo con 100.000 ventas generadas al azar (sirve cualquier número) |
| `node src/verificar.js` | Pruebas de todas las funciones (OK / DIFERENTE) |
| `node src/medir.js` | Conteo de operaciones y tiempos de las funciones |
| `node src/comparar.js` | Comparación de tiempos entre la v0.1 y la v1.0 (tarda alrededor de un minuto) |
| `node src/explorar.js` | Muestra los datos de la muestra |

## Preguntas que responde

- ¿Cuánto se vendió en total, cuántas unidades salieron y cuál es el ticket promedio?
- ¿Cuál fue la venta más grande?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto y cuáles son los 3 que más dinero dejaron?
- ¿Cómo le fue a un día en particular?
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el producto que más se vende en cada ciudad?
- ¿Qué dos productos suman exactamente el valor de una tarjeta regalo de $87.000?
- ¿Cuál es el primer cliente que compró una sola vez, para enviarle un cupón?
- ¿Cuál fue la mejor semana de ventas de septiembre?
- ¿Qué dos productos se acercan más a un presupuesto sin pasarse?

## Estructura del proyecto

```
cafe-origen-analitica/
├── src/
│   ├── datos.js        Las 12 ventas de la muestra
│   ├── catalogo.js     Precios del catálogo y ventas diarias de septiembre
│   ├── analitica.js    Todas las funciones del motor
│   ├── reporte.js      Reporte por consola v1.0
│   ├── verificar.js    Pruebas de las funciones
│   ├── generador.js    Genera n ventas al azar
│   ├── medir.js        Conteo de operaciones y tiempos
│   ├── comparar.js     Comparación v0.1 vs v1.0
│   └── explorar.js     Exploración de los datos
├── bitacora.md         Planes, trazas, casos borde y análisis de cada MiniReto
├── RENDIMIENTO.md      Complejidades, proyección y comparación v0.1 vs v1.0
└── README.md
```

## Versiones

- **v0.1 (Día 1):** indicadores, agrupaciones, ranking de productos y reporte por consola.
- **v0.2 (Día 2):** generador de datos, conteo de operaciones, análisis Big O e informe de rendimiento.
- **v1.0 (Día 3):** clientes recurrentes con Set y Map, combos de regalo, producto estrella por ciudad, mejor semana con ventana deslizante, presupuesto con dos punteros y reporte final.
