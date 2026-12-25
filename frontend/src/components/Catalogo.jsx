import productos from '../data/productos'
import ProductoCard from './ProductoCard'

function Catalogo({
  busqueda,
  setBusqueda,
  categoriaActiva,
  setCategoriaActiva,
  agregarAlCarrito,
  abrirDetalle,
}) {
  // FILTRAR PRODUCTOS
  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaActiva === 'Todos' ||
      producto.categoria === categoriaActiva

    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase())

    return coincideCategoria && coincideBusqueda
  })

  return (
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
  )
}

export default Catalogo
