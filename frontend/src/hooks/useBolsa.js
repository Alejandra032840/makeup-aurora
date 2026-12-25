import { useState, useEffect } from 'react'
import { obtenerClaveVariante } from '../utils/bolsa'

function useBolsa() {
  const [carrito, setCarrito] = useState(() => {
    const carritoGuardado = localStorage.getItem('bolsaMakeupAurora')

    try {
      return carritoGuardado ? JSON.parse(carritoGuardado) : []
    } catch {
      return []
    }
  })

  // GUARDAR LA BOLSA
  useEffect(() => {
    localStorage.setItem(
      'bolsaMakeupAurora',
      JSON.stringify(carrito)
    )
  }, [carrito])

  // AGREGAR PRODUCTOS Y TONOS (DEVUELVE SI SE PUDO AGREGAR)
  function agregarAlCarrito(producto, tonoSeleccionado = null) {
    if (
      producto.disponibilidad === 'Agotado' ||
      producto.disponibilidad === 'Descontinuado'
    ) {
      return false
    }

    if (
      producto.tonos?.length > 0 &&
      (!tonoSeleccionado || tonoSeleccionado.disponibilidad !== 'Disponible')
    ) {
      return false
    }

    const nuevoProducto = {
      ...producto,
      tonoSeleccionado,
      cantidad: 1,
    }

    const clave = obtenerClaveVariante(nuevoProducto)

    setCarrito((carritoActual) => {
      const productoExistente = carritoActual.find(
        (item) => obtenerClaveVariante(item) === clave
      )

      if (productoExistente) {
        return carritoActual.map((item) =>
          obtenerClaveVariante(item) === clave
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }

      return [...carritoActual, nuevoProducto]
    })

    return true
  }

  // ELIMINAR PRODUCTOS
  function eliminarDelCarrito(clave) {
    setCarrito((carritoActual) =>
      carritoActual.filter(
        (item) => obtenerClaveVariante(item) !== clave
      )
    )
  }

  // AUMENTAR CANTIDAD
  function aumentarCantidad(clave) {
    setCarrito((carritoActual) =>
      carritoActual.map((item) =>
        obtenerClaveVariante(item) === clave
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    )
  }

  // DISMINUIR CANTIDAD
  function disminuirCantidad(clave) {
    setCarrito((carritoActual) =>
      carritoActual
        .map((item) =>
          obtenerClaveVariante(item) === clave
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    )
  }

  // CALCULAR TOTAL
  const totalCarrito = carrito.reduce(
    (total, producto) =>
      total + producto.precio * producto.cantidad,
    0
  )

  // CALCULAR UNIDADES
  const unidadesCarrito = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  )

  return {
    carrito,
    totalCarrito,
    unidadesCarrito,
    agregarAlCarrito,
    eliminarDelCarrito,
    aumentarCantidad,
    disminuirCantidad,
  }
}

export default useBolsa
