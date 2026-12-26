import { useState } from 'react'

function Encabezado({
  busqueda,
  setBusqueda,
  unidadesCarrito,
  abrirBolsa,
  irAlInicio,
  volverAlCatalogo,
  irAContacto,
}) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [buscadorMovilAbierto, setBuscadorMovilAbierto] = useState(false)

  // CERRAR MENÚ AL NAVEGAR
  function cerrarMenu() {
    setMenuAbierto(false)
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
            irAlInicio()
          }}
        >
          AURORA MAKEUP<span>.</span>
        </a>

        <div className="nav-links desktop-links">
          <a href="/" onClick={(e) => {
            e.preventDefault()
            irAlInicio()
          }}>Inicio</a>

          <a href="#catalogo" onClick={(e) => {
            e.preventDefault()
            volverAlCatalogo()
          }}>Catálogo</a>

          <a href="#contacto" onClick={(e) => {
            e.preventDefault()
            irAContacto()
          }}>Contacto</a>
        </div>

        <button
          className="cart-button desktop-cart"
          onClick={abrirBolsa}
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
              cerrarMenu()
              irAlInicio()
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
              onClick={abrirBolsa}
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
              irAlInicio()
            }}>Inicio</a>

            <a href="#catalogo" onClick={(e) => {
              e.preventDefault()
              cerrarMenu()
              volverAlCatalogo()
            }}>Catálogo</a>

            <a href="#contacto" onClick={(e) => {
              e.preventDefault()
              cerrarMenu()
              irAContacto()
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
  )
}

export default Encabezado
