import { useState, useEffect } from 'react'
import productos from '../data/productos'

// PRODUCTOS DESTACADOS PARA LOS ANUNCIOS
const anuncios = productos
  .filter(
    (producto) =>
      producto.disponibilidad === 'Disponible' ||
      producto.disponibilidad === 'Por confirmar'
  )
  .slice(0, 3)

function useAnuncios() {
  const [anuncioActivo, setAnuncioActivo] = useState(0)

  // CAMBIAR ANUNCIO AUTOMÁTICAMENTE
  useEffect(() => {
    if (anuncios.length <= 1) return

    const intervalo = setInterval(() => {
      setAnuncioActivo((actual) => (actual + 1) % anuncios.length)
    }, 4000)

    return () => clearInterval(intervalo)
  }, [])

  // PASAR AL SIGUIENTE ANUNCIO
  function siguienteAnuncio() {
    setAnuncioActivo((actual) => (actual + 1) % anuncios.length)
  }

  // VOLVER AL ANUNCIO ANTERIOR
  function anteriorAnuncio() {
    setAnuncioActivo(
      (actual) => (actual - 1 + anuncios.length) % anuncios.length
    )
  }

  return {
    anuncioActual: anuncios[anuncioActivo],
    anuncioActivo,
    totalAnuncios: anuncios.length,
    siguienteAnuncio,
    anteriorAnuncio,
  }
}

export default useAnuncios
