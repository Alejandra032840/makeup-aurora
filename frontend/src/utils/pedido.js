import { whatsapp } from '../data/contacto'
import { metodosEntrega, metodosPago } from '../data/pedido'
import { formatearPrecio } from './bolsa'

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function obtenerMetodoEntrega(id) {
  return metodosEntrega.find((metodo) => metodo.id === id) || null
}

export function obtenerMetodoPago(id) {
  return metodosPago.find((metodo) => metodo.id === id) || null
}

export function esCiudadCali(ciudad = '') {
  const normalizada = ciudad
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

  return normalizada === 'cali' || normalizada === 'santiago de cali'
}

export function contarDigitos(valor = '') {
  return valor.replace(/\D/g, '').length
}

export function generarCodigoPedido(fecha = new Date()) {
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  const aleatorio = String(Math.floor(1000 + Math.random() * 9000))

  return `AM-${anio}${mes}${dia}-${aleatorio}`
}

export function calcularResumenPedido(lineas, metodoEntrega) {
  const subtotal = lineas.reduce(
    (acumulado, linea) => acumulado + linea.precio * linea.cantidad,
    0
  )
  const costoEnvio = metodoEntrega ? metodoEntrega.precio : 0
  const total = subtotal + costoEnvio
  const hayPorConfirmar = lineas.some((linea) => linea.porConfirmar)
  const unidades = lineas.reduce((acumulado, linea) => acumulado + linea.cantidad, 0)

  return {
    subtotal,
    costoEnvio,
    total,
    hayPorConfirmar,
    unidades,
  }
}

export function validarDatosPedido(datos, metodoEntrega, metodoPago) {
  const errores = {}

  if (datos.nombre.trim().length < 2) {
    errores.nombre = 'Ingresa tu nombre.'
  }

  if (datos.apellido.trim().length < 2) {
    errores.apellido = 'Ingresa tu apellido.'
  }

  const digitosPrincipal = contarDigitos(datos.telefono)
  if (digitosPrincipal < 7 || digitosPrincipal > 15) {
    errores.telefono = 'Ingresa un número de contacto válido (mínimo 7 dígitos).'
  }

  if (datos.telefonoAlternativo.trim()) {
    const digitosAlternativo = contarDigitos(datos.telefonoAlternativo)
    if (digitosAlternativo < 7 || digitosAlternativo > 15) {
      errores.telefonoAlternativo =
        'Revisa el número alternativo o déjalo vacío.'
    }
  }

  if (!REGEX_CORREO.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo electrónico válido.'
  }

  if (!metodoEntrega) {
    errores.metodoEntrega = 'Selecciona un método de entrega.'
  }

  if (datos.ciudad.trim().length < 2) {
    errores.ciudad = 'Indica tu ciudad.'
  } else if (metodoEntrega?.soloCali && !esCiudadCali(datos.ciudad)) {
    errores.ciudad =
      'Esta modalidad aplica solo para Cali. Elige "Envío nacional" para otras ciudades.'
  }

  if (metodoEntrega?.requiereDireccion) {
    if (datos.barrio.trim().length < 2) {
      errores.barrio = 'Indica tu barrio o sector.'
    }

    if (datos.direccion.trim().length < 5) {
      errores.direccion = 'Ingresa tu dirección completa para la entrega.'
    }
  } else if (metodoEntrega && datos.ubicacionPreferida.trim().length < 3) {
    errores.ubicacionPreferida =
      'Indica una zona o punto de encuentro sugerido en Cali.'
  }

  if (!metodoPago) {
    errores.metodoPago = 'Selecciona un método de pago.'
  } else if (metodoPago.soloCali && metodoEntrega && !metodoEntrega.soloCali) {
    errores.metodoPago =
      'El pago contra entrega está disponible solo para pedidos en Cali.'
  }

  return errores
}

export function formatearFechaPedido(isoString) {
  const fecha = new Date(isoString)

  return fecha
    .toLocaleString('es-CO', {
      dateStyle: 'long',
      timeStyle: 'short',
    })
    .replace(/\b(a|p)\.\s*m\./gi, '$1.\u00A0m.')
}

export function crearMensajePedido(pedido) {
  const { codigo, comprador, metodoEntrega, metodoPago, lineas, resumen } = pedido

  const productosTexto = lineas.map((linea) => {
    const tono = linea.tonoSeleccionado
      ? ` (Tono: ${linea.tonoSeleccionado.nombre})`
      : ''
    const subtotal = formatearPrecio(linea.precio * linea.cantidad)
    const etiqueta = linea.porConfirmar ? ' - *Por confirmar*' : ''

    return `• ${linea.cantidad} x ${linea.nombre}${tono}: ${subtotal}${etiqueta}`
  })

  const envioTexto =
    resumen.costoEnvio === 0
      ? 'Gratis'
      : `${formatearPrecio(resumen.costoEnvio)} COP${
          metodoEntrega.esPlaceholder ? ' (referencial)' : ''
        }`

  const lineasUbicacion = metodoEntrega.requiereDireccion
    ? [
        `• Ciudad: ${comprador.ciudad}`,
        `• Barrio: ${comprador.barrio}`,
        `• Dirección: ${comprador.direccion}`,
        comprador.referencia ? `• Indicaciones: ${comprador.referencia}` : null,
      ]
    : [
        `• Ciudad: ${comprador.ciudad}`,
        `• Punto de encuentro sugerido: ${comprador.ubicacionPreferida}`,
        comprador.referencia ? `• Indicaciones: ${comprador.referencia}` : null,
      ]

  const lineasContacto = [
    `• Nombre: ${comprador.nombre} ${comprador.apellido}`,
    `• WhatsApp / Teléfono: ${comprador.telefono}`,
    comprador.telefonoAlternativo
      ? `• Teléfono alternativo: ${comprador.telefonoAlternativo}`
      : null,
    `• Correo: ${comprador.correo}`,
  ]

  const bloques = [
    `¡Hola, Aurora Makeup! Confirmé mi pedido *#${codigo}*:`,
    '',
    '*Productos:*',
    ...productosTexto,
    '',
    '*Resumen:*',
    `• Subtotal: ${formatearPrecio(resumen.subtotal)} COP`,
    `• Envío (${metodoEntrega.nombre}): ${envioTexto}`,
    `*Total estimado: ${formatearPrecio(resumen.total)} COP*`,
    '',
    '*Datos del comprador:*',
    ...lineasContacto,
    '',
    '*Entrega y pago:*',
    `• Entrega: ${metodoEntrega.nombre}`,
    ...lineasUbicacion,
    `• Método de pago: ${metodoPago.nombre}`,
  ]

  if (comprador.notas) {
    bloques.push('', '*Notas adicionales:*', comprador.notas)
  }

  return bloques.filter((linea) => linea !== null).join('\n')
}

export function crearEnlaceWhatsAppPedido(pedido) {
  const mensaje = crearMensajePedido(pedido)
  return `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(mensaje)}`
}
