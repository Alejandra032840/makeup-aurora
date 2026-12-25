import { obtenerClaveVariante } from '../utils/bolsa'

function Bolsa({
  carrito,
  totalCarrito,
  cerrarBolsa,
  eliminarDelCarrito,
  aumentarCantidad,
  disminuirCantidad,
}) {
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
  )
}

export default Bolsa
