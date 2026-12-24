
import { useState } from 'react'

function ProductoDetalle({ producto, volverAlCatalogo, agregarAlCarrito }) {
  const [tonoSeleccionado, setTonoSeleccionado] = useState(null)

  const tonos = producto.tonos || []

  const noDisponible =
    producto.disponibilidad === 'Agotado' ||
    producto.disponibilidad === 'Descontinuado'

  const tonoNoDisponible =
    tonoSeleccionado !== null &&
    tonoSeleccionado.disponibilidad !== 'Disponible'

  const botonDeshabilitado =
    noDisponible ||
    (tonos.length > 0 && (!tonoSeleccionado || tonoNoDisponible))

  return (
    <section className="product-detail">
      <button
        className="detail-back"
        onClick={volverAlCatalogo}
      >
        ← Volver al catálogo
      </button>

      <div className="detail-content">
        <div className="detail-image">
          {producto.imagen ? (
            <img src={producto.imagen} alt={producto.nombre} />
          ) : (
            <span>Imagen próximamente</span>
          )}
        </div>

        <div className="detail-info">
          <p className="detail-category">
            {producto.categoria.toUpperCase()}
          </p>

          <h1>{producto.nombre}</h1>

          {producto.marca && producto.marca !== 'Por definir' && (
            <p className="detail-brand">{producto.marca}</p>
          )}

          <p className="detail-price">
            ${producto.precio.toLocaleString('es-CO')}
          </p>

          <p className="detail-description">
            {producto.descripcion || 'Descripción próximamente.'}
          </p>

          {producto.referencia && (
            <p className="detail-extra">
              <strong>Referencia:</strong> {producto.referencia}
            </p>
          )}

          {producto.presentacion && (
            <p className="detail-extra">
              <strong>Presentación:</strong> {producto.presentacion}
            </p>
          )}

          <p className={`detail-availability ${producto.disponibilidad.toLowerCase().replaceAll(' ', '-')}`}>
            {producto.disponibilidad}
          </p>

          {tonos.length > 0 && (
            <div className="detail-tones">
              <p>Selecciona un tono:</p>

              <div className="tone-options">
                {tonos.map((tono) => (
                  <button
                    key={tono.id}
                    type="button"
                    className={`tone-circle ${
                      tonoSeleccionado?.id === tono.id ? 'selected' : ''
                    } ${
                      tono.disponibilidad !== 'Disponible'
                        ? 'tone-unavailable'
                        : ''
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

          <button
            className="add-to-cart detail-add-button"
            disabled={botonDeshabilitado}
            onClick={() => agregarAlCarrito(producto, tonoSeleccionado)}
          >
            {noDisponible
              ? producto.disponibilidad === 'Agotado'
                ? 'Producto agotado'
                : 'No disponible'
              : tonos.length > 0 && !tonoSeleccionado
                ? 'Selecciona un tono'
                : 'Añadir a la bolsa'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProductoDetalle
