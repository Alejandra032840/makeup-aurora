import { useState } from 'react'
import Encabezado from './components/Encabezado'
import Portada from './components/Portada'
import Catalogo from './components/Catalogo'
import ProductoDetalle from './components/ProductoDetalle'
import Bolsa from './components/Bolsa'
import PiePagina from './components/PiePagina'
import useBolsa from './hooks/useBolsa'
import useAnuncios from './hooks/useAnuncios'
import './App.css'

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [carritoAbierto, setCarritoAbierto] = useState(false)

  const bolsa = useBolsa()
  const anuncios = useAnuncios()

  // AGREGAR A LA BOLSA Y ABRIRLA AUTOMÁTICAMENTE DESDE LA FICHA
  function agregarAlCarrito(producto, tonoSeleccionado) {
    const agregado = bolsa.agregarAlCarrito(producto, tonoSeleccionado)

    if (agregado && productoSeleccionado) {
      setCarritoAbierto(true)
    }
  }

  // ABRIR LA FICHA DE UN PRODUCTO
  function abrirDetalle(producto) {
    setProductoSeleccionado(producto)
    setCarritoAbierto(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // VOLVER AL CATÁLOGO
  function volverAlCatalogo() {
    setProductoSeleccionado(null)

    setTimeout(() => {
      document.getElementById('catalogo')?.scrollIntoView({
        behavior: 'smooth',
      })
    }, 100)
  }

  return (
    <>
      <Encabezado
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        unidadesCarrito={bolsa.unidadesCarrito}
        abrirBolsa={() => setCarritoAbierto(true)}
        volverAlCatalogo={volverAlCatalogo}
      />

      <main>
        {productoSeleccionado ? (
          <ProductoDetalle
            producto={productoSeleccionado}
            volverAlCatalogo={volverAlCatalogo}
            agregarAlCarrito={agregarAlCarrito}
          />
        ) : (
          <>
            <Portada {...anuncios} abrirDetalle={abrirDetalle} />

            <Catalogo
              busqueda={busqueda}
              setBusqueda={setBusqueda}
              categoriaActiva={categoriaActiva}
              setCategoriaActiva={setCategoriaActiva}
              agregarAlCarrito={agregarAlCarrito}
              abrirDetalle={abrirDetalle}
            />

            {/* NOSOTROS */}
            <section id="nosotros" className="catalog-section">
              <p className="eyebrow">CONOCE NUESTRA MARCA</p>

              <h2>Bienvenida a Aurora Makeup.</h2>

              <p>
                Un espacio dedicado a la belleza,
                la expresión personal y el amor
                por el maquillaje.
              </p>
            </section>
          </>
        )}

        {carritoAbierto && (
          <Bolsa
            lineas={bolsa.lineas}
            totalCarrito={bolsa.totalCarrito}
            cerrarBolsa={() => setCarritoAbierto(false)}
            eliminarDelCarrito={bolsa.eliminarDelCarrito}
            aumentarCantidad={bolsa.aumentarCantidad}
            disminuirCantidad={bolsa.disminuirCantidad}
            aceptarCambios={bolsa.aceptarCambios}
          />
        )}
      </main>

      <PiePagina />
    </>
  )
}

export default App
