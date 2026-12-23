
import { useState } from 'react'

function ProductoCard({ producto, agregarAlCarrito }) {
  const [tonoSeleccionado, setTonoSeleccionado] = useState(null)

  const noDisponible =
    producto.disponibilidad === 'Agotado' ||
    producto.disponibilidad === 'Descontinuado'

  const tonos = producto.tonos || []

  const tonoAgotado = tonoSeleccionado?.disponibilidad !== 'Disponible'

  const botonDeshabilitado =
    noDisponible ||
    (tonos.length > 0 && (!tonoSeleccionado || tonoAgotado))

  return (
    <article
      className={`product-card ${
        noDisponible ? 'product-unavailable' : ''
      }`}
    >
      <div className="product-image">
        {producto.imagen ? (
          <img src={producto.imagen} alt={producto.nombre} />
        ) : (
          <span>Imagen próximamente</span>
        )}
      </div>

      <div className="product-info">
        <p>{producto.categoria.toUpperCase()}</p>

        <h3>{producto.nombre}</h3>

        {producto.marca && producto.marca !== 'Por definir' && (
          <small>{producto.marca}</small>
        )}

        <span>
          ${producto.precio.toLocaleString('es-CO')}
        </span>

        {/* SELECTOR DE TONOS */}
        {tonos.length > 0 && (
          <div className="tone-selector">
            <p>Selecciona un tono:</p>

            <div className="tone-options">
              {tonos.map((tono) => (
                <button
                  key={tono.id}
                  type="button"
                  className={`tone-circle ${
                    tonoSeleccionado?.id === tono.id ? 'selected' : ''
                  } ${
                    tono.disponibilidad !== 'Disponible' ? 'tone-unavailable' : ''
                  }`}
                  style={{ backgroundColor: tono.color }}
                  title={`${tono.nombre} - ${tono.disponibilidad}`}
                  aria-label={tono.nombre}
                  disabled={tono.disponibilidad !== 'Disponible'}
                  onClick={() => setTonoSeleccionado(tono)}
                />
              ))}
            </div>

            <small>
              {tonoSeleccionado
                ? `Tono seleccionado: ${tonoSeleccionado.nombre}`
                : 'Elige tu tono favorito'}
            </small>
          </div>
        )}

        <small
          className={`availability ${producto.disponibilidad.toLowerCase().replaceAll(' ', '-')}`}
        >
          {producto.disponibilidad}
        </small>

        <button
          className="add-to-cart"
          onClick={() => agregarAlCarrito(producto, tonoSeleccionado)}
          disabled={botonDeshabilitado}
        >
          {noDisponible
            ? producto.disponibilidad === 'Agotado'
              ? 'Producto agotado'
              : 'No disponible'
            : tonos.length > 0 && !tonoSeleccionado
              ? 'Selecciona un tono'
              : tonoAgotado
                ? 'Tono no disponible'
                : 'Añadir a la bolsa'}
        </button>
      </div>
    </article>
  )
}

export default ProductoCard
