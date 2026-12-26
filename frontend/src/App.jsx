import { useState } from 'react'
import Encabezado from './components/Encabezado'
import Portada from './components/Portada'
import Catalogo from './components/Catalogo'
import ProductoDetalle from './components/ProductoDetalle'
import Bolsa from './components/Bolsa'
import Pedido from './components/Pedido'
import PiePagina from './components/PiePagina'
import useBolsa from './hooks/useBolsa'
import useAnuncios from './hooks/useAnuncios'
import './App.css'

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [pedidoAbierto, setPedidoAbierto] = useState(false)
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
    setPedidoAbierto(false)
    setCarritoAbierto(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // INICIAR EL FLUJO DE PEDIDO DESDE LA BOLSA
  function iniciarPedido() {
    bolsa.aceptarCambios()
    setCarritoAbierto(false)
    setProductoSeleccionado(null)
    setPedidoAbierto(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // VOLVER AL INICIO (PORTADA)
  function irAlInicio() {
    setProductoSeleccionado(null)
    setPedidoAbierto(false)
    setCarritoAbierto(false)

    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname)
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // VOLVER AL CATÁLOGO
  function volverAlCatalogo() {
    const estabaEnOtraVista = Boolean(productoSeleccionado || pedidoAbierto)

    setProductoSeleccionado(null)
    setPedidoAbierto(false)
    setCarritoAbierto(false)

    const desplazar = () => {
      document.getElementById('catalogo')?.scrollIntoView({
        behavior: 'smooth',
      })
    }

    if (estabaEnOtraVista) {
      setTimeout(desplazar, 80)
    } else {
      desplazar()
    }
  }

  // IR A CONTACTO
  function irAContacto() {
    const estabaEnOtraVista = Boolean(productoSeleccionado || pedidoAbierto)

    setProductoSeleccionado(null)
    setPedidoAbierto(false)
    setCarritoAbierto(false)

    const desplazar = () => {
      document.getElementById('contacto')?.scrollIntoView({
        behavior: 'smooth',
      })
    }

    if (estabaEnOtraVista) {
      setTimeout(desplazar, 80)
    } else {
      desplazar()
    }
  }

  return (
    <>
      <Encabezado
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        unidadesCarrito={bolsa.unidadesCarrito}
        abrirBolsa={() => setCarritoAbierto(true)}
        irAlInicio={irAlInicio}
        volverAlCatalogo={volverAlCatalogo}
        irAContacto={irAContacto}
      />

      <main>
        {pedidoAbierto ? (
          <Pedido
            lineas={bolsa.lineas}
            abrirBolsa={() => setCarritoAbierto(true)}
            vaciarBolsa={bolsa.vaciarBolsa}
            volverAlCatalogo={volverAlCatalogo}
          />
        ) : productoSeleccionado ? (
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
            iniciarPedido={iniciarPedido}
          />
        )}
      </main>

      <PiePagina />
    </>
  )
}

export default App
