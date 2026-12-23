
import { useState, useEffect } from 'react'
import productos from './data/productos'
import ProductoCard from './components/ProductoCard'
import './App.css'

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')

  const [carrito, setCarrito] = useState(() => {
    const carritoGuardado = localStorage.getItem('bolsaMakeupAurora')
    return carritoGuardado ? JSON.parse(carritoGuardado) : []
  })

  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [anuncioActivo, setAnuncioActivo] = useState(0)

  // PRODUCTOS DESTACADOS PARA LOS ANUNCIOS
  const anuncios = productos
  .filter(
    (producto) =>
      producto.disponibilidad === 'Disponible' ||
      producto.disponibilidad === 'Por confirmar'
  )
  .slice(0, 3)

  // CAMBIAR ANUNCIO AUTOMÁTICAMENTE
  useEffect(() => {
    if (anuncios.length <= 1) return

    const intervalo = setInterval(() => {
      setAnuncioActivo((actual) => (actual + 1) % anuncios.length)
    }, 4000)

    return () => clearInterval(intervalo)
  }, [anuncios.length])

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

  // GUARDAR LA BOLSA
  useEffect(() => {
    localStorage.setItem(
      'bolsaMakeupAurora',
      JSON.stringify(carrito)
    )
  }, [carrito])

  // AGREGAR PRODUCTOS
  function agregarAlCarrito(producto) {
    if (
      producto.disponibilidad === 'Agotado' ||
      producto.disponibilidad === 'Descontinuado'
    ) {
      return
    }

    const productoExistente = carrito.find(
      (item) => item.id === producto.id
    )

    if (productoExistente) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      )
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }])
    }
  }

  // ELIMINAR PRODUCTOS
  function eliminarDelCarrito(index) {
    const nuevaBolsa = [...carrito]
    nuevaBolsa.splice(index, 1)
    setCarrito(nuevaBolsa)
  }

  // AUMENTAR CANTIDAD
  function aumentarCantidad(id) {
    setCarrito(
      carrito.map((item) =>
        item.id === id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    )
  }

  // DISMINUIR CANTIDAD
  function disminuirCantidad(id) {
    setCarrito(
      carrito
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    )
  }

  // FILTRAR PRODUCTOS
  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaActiva === 'Todos' ||
      producto.categoria === categoriaActiva

    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase())

    return coincideCategoria && coincideBusqueda
  })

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

  const anuncioActual = anuncios[anuncioActivo]

  return (
    <>
      <header className="header">
        <div className="announcement">
          BELLEZA EN CADA DETALLE
        </div>

        <nav className="navbar">
          <a href="/" className="brand">
            MAKEUP AURORA<span>.</span>
          </a>

          <div className="nav-links">
            <a href="/">Inicio</a>
            <a href="#catalogo">Catálogo</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>
          </div>

          <button
            className="cart-button"
            onClick={() => setCarritoAbierto(true)}
          >
            Bolsa ({unidadesCarrito})
          </button>
        </nav>
      </header>

      <main>
        {/* PORTADA */}
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">DESCUBRE TU PROPIA BELLEZA</p>

            <h1>
              Tu belleza
              <br />
              es un <em>arte.</em>
            </h1>

            <p className="hero-description">
              Una selección especial de maquillaje
              para expresar tu esencia y resaltar
              lo que te hace única.
            </p>

            <a href="#catalogo" className="shop-button">
              DESCUBRIR PRODUCTOS →
            </a>
          </div>

          {/* CARRUSEL PUBLICITARIO */}
          <div className="hero-decoration">
            {anuncioActual && (
              <>
                <div className="ad-image">
                  {anuncioActual.imagen ? (
                    <img
                      src={anuncioActual.imagen}
                      alt={anuncioActual.nombre}
                    />
                  ) : (
                    <span>PRÓXIMAMENTE</span>
                  )}
                </div>

                <div className="ad-content">
                  <p className="ad-label">NOVEDADES MAKEUP AURORA</p>

                  <h2>{anuncioActual.nombre}</h2>

                  <p className="ad-description">
                    Descubre un nuevo favorito para tu colección.
                  </p>

                  <span className="ad-price">
                    ${anuncioActual.precio.toLocaleString('es-CO')}
                  </span>

                  <a href="#catalogo" className="ad-button">
                    DESCUBRIR PRODUCTO →
                  </a>
                </div>
              </>
            )}

            {anuncios.length > 1 && (
              <div className="ad-controls">
                <button
                  onClick={anteriorAnuncio}
                  aria-label="Anuncio anterior"
                >
                  ←
                </button>

                <span>
                  {anuncioActivo + 1} / {anuncios.length}
                </span>

                <button
                  onClick={siguienteAnuncio}
                  aria-label="Siguiente anuncio"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CATÁLOGO */}
        <section id="catalogo" className="catalog-section">
          <p className="eyebrow">NUESTRA SELECCIÓN</p>

          <h2>Encuentra tus favoritos.</h2>

          <p>
            Descubre productos seleccionados para resaltar
            tu belleza y expresar tu estilo.
          </p>

          {/* BUSCADOR */}
          <div className="search-container">
            <input
              type="text"
              placeholder="¿Qué producto estás buscando?"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          {/* CATEGORÍAS */}
          <div className="categories">
            {['Todos', 'Rostro', 'Ojos', 'Labios', 'Accesorios'].map(
              (categoria) => (
                <button
                  key={categoria}
                  className={`category ${
                    categoriaActiva === categoria ? 'active' : ''
                  }`}
                  onClick={() => setCategoriaActiva(categoria)}
                >
                  {categoria}
                </button>
              )
            )}
          </div>

          {/* PRODUCTOS */}
          <div className="products-grid">
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((producto) => (
                <ProductoCard
                  key={producto.id}
                  producto={producto}
                  agregarAlCarrito={agregarAlCarrito}
                />
              ))
            ) : (
              <p className="no-results">
                No encontramos productos con esa búsqueda.
              </p>
            )}
          </div>
        </section>

        {/* BOLSA DE COMPRAS */}
        {carritoAbierto && (
          <div className="cart-overlay">
            <div className="cart-panel">
              <div className="cart-header">
                <h2>Tu bolsa de compras</h2>

                <button
                  className="close-cart"
                  onClick={() => setCarritoAbierto(false)}
                >
                  ×
                </button>
              </div>

              {carrito.length === 0 ? (
                <p className="empty-cart">
                  Tu bolsa está vacía.
                </p>
              ) : (
                <div className="cart-products">
                  {carrito.map((producto) => (
                    <div
                      className="cart-item"
                      key={producto.id}
                    >
                      <div>
                        <h3>{producto.nombre}</h3>

                        <p>
                          ${producto.precio.toLocaleString('es-CO')}
                        </p>

                        <div className="quantity-controls">
                          <button
                            onClick={() => disminuirCantidad(producto.id)}
                          >
                            −
                          </button>

                          <span>{producto.cantidad}</span>

                          <button
                            onClick={() => aumentarCantidad(producto.id)}
                          >
                            +
                          </button>
                        </div>

                        <p>
                          Subtotal: $
                          {(producto.precio * producto.cantidad).toLocaleString('es-CO')}
                        </p>

                        <button
                          className="remove-product"
                          onClick={() =>
                            eliminarDelCarrito(
                              carrito.findIndex(
                                (item) => item.id === producto.id
                              )
                            )
                          }
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="cart-total">
                <span>Total</span>

                <strong>
                  ${totalCarrito.toLocaleString('es-CO')}
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* NOSOTROS */}
        <section id="nosotros" className="catalog-section">
          <p className="eyebrow">CONOCE NUESTRA MARCA</p>

          <h2>Bienvenida a Makeup Aurora.</h2>

          <p>
            Un espacio dedicado a la belleza,
            la expresión personal y el amor
            por el maquillaje.
          </p>
        </section>
      </main>

      {/* PIE DE PÁGINA */}
      <footer id="contacto">
        <p>MAKEUP AURORA — BELLEZA EN CADA DETALLE.</p>
      </footer>
    </>
  )
}

export default App
