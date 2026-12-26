import { useState } from 'react'
import { notaPreciosEnvio } from '../data/pedido'
import { formatearPrecio, obtenerClaveVariante } from '../utils/bolsa'
import {
  crearEnlaceWhatsAppPedido,
  crearMensajePedido,
  formatearFechaPedido,
} from '../utils/pedido'

function PedidoConfirmacion({
  pedido,
  bolsaTieneProductos,
  editarPedido,
  vaciarBolsa,
  volverAlCatalogo,
}) {
  const [copiado, setCopiado] = useState(false)
  const [errorCopia, setErrorCopia] = useState(false)
  const [confirmandoVaciado, setConfirmandoVaciado] = useState(false)
  const [bolsaVaciada, setBolsaVaciada] = useState(false)

  const { codigo, fecha, comprador, metodoEntrega, metodoPago, lineas, resumen } =
    pedido

  const enlaceWhatsApp = crearEnlaceWhatsAppPedido(pedido)

  async function copiarResumen() {
    const mensaje = crearMensajePedido(pedido)
    setErrorCopia(false)

    try {
      await navigator.clipboard.writeText(mensaje)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 3000)
    } catch {
      setErrorCopia(true)
    }
  }

  function confirmarVaciarBolsa() {
    vaciarBolsa()
    setConfirmandoVaciado(false)
    setBolsaVaciada(true)
  }

  return (
    <section className="order-section">
      <div className="order-steps" aria-label="Progreso del pedido">
        <span className="order-step done">
          <strong>1</strong>
          Datos y entrega
        </span>
        <span className="order-step-divider" aria-hidden="true" />
        <span className="order-step active" aria-current="step">
          <strong>2</strong>
          Confirmación
        </span>
      </div>

      <div className="confirmation-card">
        <div className="confirmation-badge" aria-hidden="true">
          ✓
        </div>

        <p className="eyebrow">PEDIDO LISTO PARA ENVIAR</p>
        <h1>¡Gracias, {comprador.nombre}!</h1>

        <p className="confirmation-lead">
          Registramos el resumen de tu pedido. Envíanoslo por WhatsApp para
          confirmar disponibilidad y coordinar tu entrega.
        </p>

        <div className="confirmation-meta">
          <div>
            <span>Número de pedido</span>
            <strong>{codigo}</strong>
          </div>
          <div>
            <span>Fecha</span>
            <strong>{formatearFechaPedido(fecha)}</strong>
          </div>
        </div>

        <div className="confirmation-actions">
          <a
            href={enlaceWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="order-primary-button"
          >
            Enviar pedido por WhatsApp
          </a>

          <button
            type="button"
            className="order-secondary-button"
            onClick={copiarResumen}
          >
            {copiado ? '¡Resumen copiado!' : 'Copiar resumen del pedido'}
          </button>
        </div>

        {errorCopia && (
          <p className="order-feedback error" role="alert">
            No pudimos copiar automáticamente. Puedes enviar el pedido directo por
            WhatsApp.
          </p>
        )}

        {(resumen.hayPorConfirmar || metodoEntrega.esPlaceholder) && (
          <div className="order-notice-box" role="status">
            {metodoEntrega.esPlaceholder && <p>{notaPreciosEnvio}</p>}
            {resumen.hayPorConfirmar && (
              <p>
                Tu pedido incluye productos marcados como «Por confirmar». Te
                avisaremos su disponibilidad exacta por WhatsApp.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="confirmation-grid">
        <div className="confirmation-block">
          <h2>Datos del comprador</h2>
          <dl className="confirmation-list">
            <div>
              <dt>Nombre completo</dt>
              <dd>
                {comprador.nombre} {comprador.apellido}
              </dd>
            </div>
            <div>
              <dt>WhatsApp / Teléfono</dt>
              <dd>{comprador.telefono}</dd>
            </div>
            {comprador.telefonoAlternativo && (
              <div>
                <dt>Teléfono alternativo</dt>
                <dd>{comprador.telefonoAlternativo}</dd>
              </div>
            )}
            <div>
              <dt>Correo electrónico</dt>
              <dd>{comprador.correo}</dd>
            </div>
          </dl>
        </div>

        <div className="confirmation-block">
          <h2>Entrega y pago</h2>
          <dl className="confirmation-list">
            <div>
              <dt>Método de entrega</dt>
              <dd>
                {metodoEntrega.nombre}
                <small>{metodoEntrega.tiempoEstimado}</small>
              </dd>
            </div>
            <div>
              <dt>Ciudad</dt>
              <dd>{comprador.ciudad}</dd>
            </div>
            {metodoEntrega.requiereDireccion ? (
              <>
                <div>
                  <dt>Barrio</dt>
                  <dd>{comprador.barrio}</dd>
                </div>
                <div>
                  <dt>Dirección</dt>
                  <dd>{comprador.direccion}</dd>
                </div>
              </>
            ) : (
              <div>
                <dt>Punto de encuentro</dt>
                <dd>{comprador.ubicacionPreferida}</dd>
              </div>
            )}
            {comprador.referencia && (
              <div>
                <dt>Indicaciones</dt>
                <dd>{comprador.referencia}</dd>
              </div>
            )}
            <div>
              <dt>Método de pago</dt>
              <dd>{metodoPago.nombre}</dd>
            </div>
            {comprador.notas && (
              <div>
                <dt>Notas del pedido</dt>
                <dd>{comprador.notas}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="confirmation-block confirmation-products">
        <h2>Productos de tu pedido ({resumen.unidades})</h2>

        <div className="order-summary-items">
          {lineas.map((producto) => (
            <div
              className="order-summary-item"
              key={obtenerClaveVariante(producto)}
            >
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="order-summary-image"
              />

              <div className="order-summary-details">
                <h3>{producto.nombre}</h3>
                {producto.tonoSeleccionado && (
                  <p className="order-summary-tone">
                    <span
                      className="cart-tone-circle"
                      style={{ backgroundColor: producto.tonoSeleccionado.color }}
                    />
                    Tono: {producto.tonoSeleccionado.nombre}
                  </p>
                )}
                <p>
                  {producto.cantidad} × {formatearPrecio(producto.precio)}
                </p>
                {producto.porConfirmar && (
                  <span className="availability por-confirmar">
                    Por confirmar
                  </span>
                )}
              </div>

              <strong className="order-summary-subtotal">
                {formatearPrecio(producto.precio * producto.cantidad)}
              </strong>
            </div>
          ))}
        </div>

        <div className="order-totals">
          <div>
            <span>Subtotal</span>
            <span>{formatearPrecio(resumen.subtotal)}</span>
          </div>
          <div>
            <span>
              Envío ({metodoEntrega.nombre})
              {metodoEntrega.esPlaceholder && (
                <small className="order-placeholder-tag">Referencial</small>
              )}
            </span>
            <span>
              {resumen.costoEnvio === 0
                ? 'Gratis'
                : formatearPrecio(resumen.costoEnvio)}
            </span>
          </div>
          <div className="order-total-final">
            <span>Total estimado</span>
            <strong>{formatearPrecio(resumen.total)} COP</strong>
          </div>
        </div>
      </div>

      <div className="confirmation-footer-actions">
        <button
          type="button"
          className="order-text-button"
          onClick={editarPedido}
        >
          ← Editar datos del pedido
        </button>

        <div className="confirmation-right-actions">
          {bolsaVaciada ? (
            <span className="order-feedback success" role="status">
              Tu bolsa fue vaciada.
            </span>
          ) : (
            bolsaTieneProductos &&
            (confirmandoVaciado ? (
              <div className="order-confirm-clear">
                <span>¿Vaciar tu bolsa?</span>
                <button
                  type="button"
                  className="order-danger-button"
                  onClick={confirmarVaciarBolsa}
                >
                  Sí, vaciar
                </button>
                <button
                  type="button"
                  className="order-text-button"
                  onClick={() => setConfirmandoVaciado(false)}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="order-secondary-button compact"
                onClick={() => setConfirmandoVaciado(true)}
              >
                Vaciar bolsa
              </button>
            ))
          )}

          <button
            type="button"
            className="order-primary-button compact"
            onClick={volverAlCatalogo}
          >
            Volver al catálogo
          </button>
        </div>
      </div>
    </section>
  )
}

export default PedidoConfirmacion
