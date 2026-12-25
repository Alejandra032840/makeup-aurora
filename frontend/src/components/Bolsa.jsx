import { crearEnlacePedido, obtenerClaveVariante } from '../utils/bolsa'

function Bolsa({
  lineas,
  totalCarrito,
  cerrarBolsa,
  eliminarDelCarrito,
  aumentarCantidad,
  disminuirCantidad,
  aceptarCambios,
}) {
  const lineasPedido = lineas.filter((linea) => linea.incluido)
  const hayCambios = lineas.some((linea) => linea.avisos.length > 0)
  const hayPorConfirmar = lineasPedido.some((linea) => linea.porConfirmar)

  return (
    <div className="cart-overlay">
      <div className="cart-panel">
        <div className="cart-header">
          <h2>Tu bolsa de compras</h2>

          <button
            className="close-cart"
            onClick={cerrarBolsa}
          >
            ×
          </button>
        </div>

        {lineas.length === 0 ? (
          <p className="empty-cart">
            Tu bolsa está vacía.
          </p>
        ) : (
          <div className="cart-products">
            {hayCambios && (
              <p className="cart-notice" role="status">
                Algunos productos cambiaron desde que los agregaste.
                Revisa tu bolsa antes de continuar.
              </p>
            )}

            {lineas.map((producto) => {
              const clave = obtenerClaveVariante(producto)

              return (
                <div
                  className={`cart-item ${
                    producto.incluido ? '' : 'cart-item-excluded'
                  }`}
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

                      {producto.porConfirmar && (
                        <span className="availability por-confirmar">
                          Por confirmar
                        </span>
                      )}

                      {producto.avisos.map((aviso) => (
                        <p className="cart-item-notice" key={aviso}>
                          {aviso}
                        </p>
                      ))}

                      {producto.incluido && (
                        <>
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
                        </>
                      )}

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

        {lineas.length > 0 && (
          <div className="cart-checkout">
            {lineasPedido.length > 0 ? (
              <>
                <a
                  className="checkout-button"
                  href={crearEnlacePedido(lineasPedido, totalCarrito)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={aceptarCambios}
                >
                  Continuar con mi pedido
                </a>

                <p>
                  Se abrirá WhatsApp con tu pedido listo para enviar.
                  {hayPorConfirmar &&
                    ' Te confirmaremos la disponibilidad de los productos por confirmar.'}
                </p>
              </>
            ) : (
              <>
                <button type="button" className="checkout-button" disabled>
                  Continuar con mi pedido
                </button>

                <p>Agrega un producto disponible para hacer tu pedido.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Bolsa
