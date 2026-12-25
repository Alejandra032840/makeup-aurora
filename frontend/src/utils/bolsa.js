// IDENTIFICAR CADA PRODUCTO Y SU TONO
export function obtenerClaveVariante(producto) {
  return `${producto.id}-${producto.tonoSeleccionado?.id || 'sin-tono'}`
}
