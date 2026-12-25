function Portada({
  anuncioActual,
  anuncioActivo,
  totalAnuncios,
  siguienteAnuncio,
  anteriorAnuncio,
  abrirDetalle,
}) {
  return (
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

        {totalAnuncios > 1 && (
          <div className="ad-controls">
            <button
              onClick={anteriorAnuncio}
              aria-label="Anuncio anterior"
            >
              ←
            </button>

            <span>
              {anuncioActivo + 1} / {totalAnuncios}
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
  )
}

export default Portada
