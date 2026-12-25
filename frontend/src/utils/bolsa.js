import productos from '../data/productos'
import { whatsapp } from '../data/contacto'

// IDENTIFICAR CADA PRODUCTO Y SU TONO
export function obtenerClaveVariante(producto) {
  return `${producto.id}-${producto.tonoSeleccionado?.id || 'sin-tono'}`
}

export function formatearPrecio(valor) {
  return `$${valor.toLocaleString('es-CO')}`
}

// LEER LA BOLSA GUARDADA, IGNORANDO DATOS DAÑADOS
export function leerBolsaGuardada() {
  try {
    const guardada = JSON.parse(localStorage.getItem('bolsaMakeupAurora'))

    if (!Array.isArray(guardada)) return []

    return guardada.filter(
      (item) =>
        item?.id !== undefined &&
        typeof item.nombre === 'string' &&
        Number.isFinite(item.precio) &&
        Number.isInteger(item.cantidad) &&
        item.cantidad > 0
    )
  } catch {
    return []
  }
}

// SABER POR QUÉ UN PRODUCTO GUARDADO YA NO SE PUEDE PEDIR
function obtenerMotivoExclusion(item, producto, tono) {
  if (!producto || producto.disponibilidad === 'Descontinuado') {
    return 'Este producto ya no está disponible.'
  }

  if (producto.disponibilidad === 'Agotado') {
    return 'Este producto está agotado.'
  }

  if (item.tonoSeleccionado) {
    if (!tono || tono.disponibilidad === 'Descontinuado') {
      return 'Este tono ya no está disponible.'
    }

    if (tono.disponibilidad === 'Agotado') {
      return 'Este tono está agotado.'
    }
  } else if (producto.tonos?.length > 0) {
    return 'Ahora este producto se pide por tono. Elige uno en el catálogo.'
  }

  return null
}

// COMPARAR UN PRODUCTO GUARDADO CON EL CATÁLOGO ACTUAL
export function revisarItem(item) {
  const producto = productos.find((actual) => actual.id === item.id)
  const tono = producto?.tonos?.find(
    (actual) => actual.id === item.tonoSeleccionado?.id
  )

  const motivoExclusion = obtenerMotivoExclusion(item, producto, tono)

  const vigente = {
    ...item,
    ...producto,
    tonoSeleccionado: tono || item.tonoSeleccionado,
    cantidad: item.cantidad,
  }

  if (motivoExclusion) {
    return {
      ...vigente,
      incluido: false,
      porConfirmar: false,
      avisos: [`${motivoExclusion} No se incluirá en tu pedido.`],
    }
  }

  const porConfirmar =
    producto.disponibilidad === 'Por confirmar' ||
    tono?.disponibilidad === 'Por confirmar'

  const antesPorConfirmar =
    item.disponibilidad === 'Por confirmar' ||
    item.tonoSeleccionado?.disponibilidad === 'Por confirmar'

  const avisos = []

  if (item.precio !== producto.precio) {
    avisos.push(
      `El precio cambió de ${formatearPrecio(item.precio)} a ${formatearPrecio(producto.precio)}.`
    )
  }

  if (porConfirmar && !antesPorConfirmar) {
    avisos.push('Su disponibilidad ahora está por confirmar.')
  }

  return { ...vigente, incluido: true, porConfirmar, avisos }
}

// CREAR EL ENLACE DE WHATSAPP CON EL PEDIDO
export function crearEnlacePedido(lineas, total) {
  const detalle = lineas.map((linea) => {
    const tono = linea.tonoSeleccionado
      ? ` (Tono: ${linea.tonoSeleccionado.nombre})`
      : ''
    const subtotal = formatearPrecio(linea.precio * linea.cantidad)
    const etiqueta = linea.porConfirmar ? ' - *Por confirmar*' : ''

    return `• ${linea.cantidad} x ${linea.nombre}${tono}: ${subtotal}${etiqueta}`
  })

  const mensaje = [
    '¡Hola, Aurora Makeup! Quiero hacer este pedido:',
    '',
    ...detalle,
    '',
    `*Total: ${formatearPrecio(total)} COP*`,
  ].join('\n')

  return `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(mensaje)}`
}
