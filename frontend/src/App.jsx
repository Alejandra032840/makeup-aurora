
import { useState, useEffect } from 'react'
import productos from './data/productos'
import ProductoCard from './components/ProductoCard'
import ProductoDetalle from './components/ProductoDetalle'
import './App.css'

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)

  const [carrito, setCarrito] = useState(() => {
    const carritoGuardado = localStorage.getItem('bolsaMakeupAurora')

    try {
      return carritoGuardado ? JSON.parse(carritoGuardado) : []
    } catch {
      return []
    }
  })

  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [buscadorMovilAbierto, setBuscadorMovilAbierto] = useState(false)
  const [anuncioActivo, setAnuncioActivo] = useState(0)

  // IDENTIFICAR CADA PRODUCTO Y SU TONO
  function obtenerClaveVariante(producto) {
    return `${producto.id}-${producto.tonoSeleccionado?.id || 'sin-tono'}`
  }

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

  // AGREGAR PRODUCTOS Y TONOS
  function agregarAlCarrito(producto, tonoSeleccionado = null) {
    if (
      producto.disponibilidad === 'Agotado' ||
      producto.disponibilidad === 'Descontinuado'
    ) {
      return
    }

    if (
      producto.tonos?.length > 0 &&
      (!tonoSeleccionado || tonoSeleccionado.disponibilidad !== 'Disponible')
    ) {
      return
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

    // ABRIR LA BOLSA AUTOMÁTICAMENTE DESDE LA FICHA
    if (productoSeleccionado) {
      setCarritoAbierto(true)
    }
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

  // CERRAR MENÚ AL NAVEGAR
  function cerrarMenu() {
    setMenuAbierto(false)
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

  // ABRIR BUSCADOR MÓVIL
  function abrirBuscador() {
    setBuscadorMovilAbierto((actual) => !actual)
    setMenuAbierto(false)

    if (buscadorMovilAbierto) {
      setBusqueda('')
    } else {
      setTimeout(() => {
        document.getElementById('buscador-productos')?.focus()
      }, 100)
    }
  }

  return (
    <>
      <header className="header">
        <div className="announcement">
          BELLEZA EN CADA DETALLE
        </div>

        <nav className="navbar">
          {/* MENÚ PARA COMPUTADOR */}
          <a
            href="/"
            className="brand desktop-brand"
            onClick={(e) => {
              e.preventDefault()
              volverAlCatalogo()
            }}
          >
            AURORA MAKEUP<span>.</span>
          </a>

          <div className="nav-links desktop-links">
            <a href="/" onClick={(e) => {
              e.preventDefault()
              volverAlCatalogo()
            }}>Inicio</a>

            <a href="#catalogo" onClick={volverAlCatalogo}>Catálogo</a>
            <a href="#nosotros" onClick={volverAlCatalogo}>Nosotros</a>
            <a href="#contacto" onClick={volverAlCatalogo}>Contacto</a>
          </div>

          <button
            className="cart-button desktop-cart"
            onClick={() => setCarritoAbierto(true)}
          >
            Bolsa ({unidadesCarrito})
          </button>

          {/* ENCABEZADO EXCLUSIVO PARA CELULAR */}
          <div className="mobile-navbar">
            <button
              className="mobile-menu-button"
              onClick={() => setMenuAbierto((actual) => !actual)}
              aria-label="Abrir menú"
              aria-expanded={menuAbierto}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <a
              href="/"
              className="brand mobile-brand"
              onClick={(e) => {
                e.preventDefault()
                volverAlCatalogo()
              }}
            >
              AURORA MAKEUP<span>.</span>
            </a>

            <div className="mobile-actions">
              <button
                className="mobile-icon-button"
                onClick={abrirBuscador}
                aria-label="Buscar productos"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8"></circle>
                  <path d="m16 16 5 5"></path>
                </svg>
              </button>

              <button
                className="mobile-icon-button mobile-cart"
                onClick={() => setCarritoAbierto(true)}
                aria-label={`Abrir bolsa, ${unidadesCarrito} productos`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 8h14l1 13H4L5 8Z"></path>
                  <path d="M9 9V6a3 3 0 0 1 6 0v3"></path>
                </svg>

                {unidadesCarrito > 0 && (
                  <span className="mobile-cart-count">
                    {unidadesCarrito}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* ENLACES DESPLEGABLES EN CELULAR */}
          {menuAbierto && (
            <div className="mobile-menu">
              <a href="/" onClick={(e) => {
                e.preventDefault()
                cerrarMenu()
                volverAlCatalogo()
              }}>Inicio</a>

              <a href="#catalogo" onClick={() => {
                cerrarMenu()
                volverAlCatalogo()
              }}>Catálogo</a>

              <a href="#nosotros" onClick={() => {
                cerrarMenu()
                volverAlCatalogo()
              }}>Nosotros</a>

              <a href="#contacto" onClick={() => {
                cerrarMenu()
                volverAlCatalogo()
              }}>Contacto</a>
            </div>
          )}
        </nav>

        {/* BUSCADOR DESPLEGABLE EN CELULAR */}
        {buscadorMovilAbierto && (
          <div className="mobile-search-container">
            <input
              type="text"
              placeholder="¿Qué producto estás buscando?"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        )}
      </header>

      <main>
        {productoSeleccionado ? (
          <ProductoDetalle
            producto={productoSeleccionado}
            volverAlCatalogo={volverAlCatalogo}
            agregarAlCarrito={agregarAlCarrito}
          />
        ) : (
          <>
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
                      <p className="ad-label">NOVEDADES AURORA MAKEUP</p>

                      <h2>{anuncioActual.nombre}</h2>

                      <p className="ad-description">
                        Descubre un nuevo favorito para tu colección.
                      </p>

                      <span className="ad-price">
                        ${anuncioActual.precio.toLocaleString('es-CO')}
                      </span>

                      <a
                        href="#catalogo"
                        className="ad-button"
                        onClick={(e) => {
                          e.preventDefault()
                          abrirDetalle(anuncioActual)
                        }}
                      >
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
                  id="buscador-productos"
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
                      abrirDetalle={abrirDetalle}
                    />
                  ))
                ) : (
                  <p className="no-results">
                    No encontramos productos con esa búsqueda.
                  </p>
                )}
              </div>
            </section>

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
                  {carrito.map((producto) => {
                    const clave = obtenerClaveVariante(producto)

                    return (
                      <div
                        className="cart-item"
                        key={clave}
                      >
                        <div className="cart-item-content">
                          <img
                            src={producto.imagen}
                            alt={producto.nombre}
                            className="cart-item-image"
                          />

                          <div className="cart-item-details">
                            <h3>{producto.nombre}</h3>

                            {producto.referencia && (
                              <small>Ref. {producto.referencia}</small>
                            )}

                            {producto.presentacion && (
                              <p>{producto.presentacion}</p>
                            )}

                            {producto.tonoSeleccionado && (
                              <div className="cart-selected-tone">
                                <span
                                  className="cart-tone-circle"
                                  style={{
                                    backgroundColor: producto.tonoSeleccionado.color,
                                  }}
                                />

                                <span>
                                  Tono: {producto.tonoSeleccionado.nombre}
                                </span>
                              </div>
                            )}

                            <p className="cart-item-price">
                              ${producto.precio.toLocaleString('es-CO')}
                            </p>

                            <div className="quantity-controls">
                              <button
                                onClick={() => disminuirCantidad(clave)}
                              >
                                −
                              </button>

                              <span>{producto.cantidad}</span>

                              <button
                                onClick={() => aumentarCantidad(clave)}
                              >
                                +
                              </button>
                            </div>

                            <p className="cart-subtotal">
                              Subtotal: $
                              {(producto.precio * producto.cantidad).toLocaleString('es-CO')}
                            </p>

                            <button
                              className="remove-product"
                              onClick={() => eliminarDelCarrito(clave)}
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="cart-total">
                <span>Total</span>

                <strong>
                  ${totalCarrito.toLocaleString('es-CO')}
                </strong>
              </div>

              {carrito.length > 0 && (
                <div className="cart-checkout">
                  <button type="button" disabled>
                    Continuar con mi pedido
                  </button>

                  <p>Próximamente podrás confirmar tu pedido.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* PIE DE PÁGINA */}
      <footer id="contacto" className="contact-footer">
        <div className="contact-content">
          <h2>CONTACTO</h2>

          <p className="contact-description">
            ¿Tienes dudas sobre un producto o quieres realizar un pedido?
            Estamos aquí para ayudarte.
          </p>

          <div className="contact-details">
            <a
              href="https://wa.me/573185915297"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
              <span>+57 318 591 5297</span>
            </a>

            <a
              href="https://www.instagram.com/Makeup_.aurora/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
              <span>@Makeup_.aurora</span>
            </a>

            <div>
              Ubicación
              <span>Cali, Valle del Cauca</span>
            </div>
          </div>

          <p className="contact-email">
            Correo electrónico próximamente.
          </p>
        </div>

        <div className="footer-bottom">
          <p>AURORA MAKEUP — BELLEZA EN CADA DETALLE.</p>
        </div>
      </footer>
    </>
  )
}

export default App
