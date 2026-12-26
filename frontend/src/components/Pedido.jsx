import { useState } from 'react'
import { metodosEntrega, metodosPago, notaPreciosEnvio } from '../data/pedido'
import { formatearPrecio, obtenerClaveVariante } from '../utils/bolsa'
import {
  calcularResumenPedido,
  generarCodigoPedido,
  obtenerMetodoEntrega,
  obtenerMetodoPago,
  validarDatosPedido,
} from '../utils/pedido'
import PedidoConfirmacion from './PedidoConfirmacion'

const DATOS_INICIALES = {
  nombre: '',
  apellido: '',
  telefono: '',
  telefonoAlternativo: '',
  correo: '',
  ciudad: 'Cali',
  barrio: '',
  direccion: '',
  ubicacionPreferida: '',
  referencia: '',
  notas: '',
}

const ORDEN_CAMPOS = [
  'nombre',
  'apellido',
  'telefono',
  'telefonoAlternativo',
  'correo',
  'metodoEntrega',
  'ciudad',
  'barrio',
  'direccion',
  'ubicacionPreferida',
  'metodoPago',
]

function Pedido({
  lineas,
  abrirBolsa,
  vaciarBolsa,
  volverAlCatalogo,
}) {
  const [datos, setDatos] = useState(DATOS_INICIALES)
  const [entregaId, setEntregaId] = useState(metodosEntrega[0].id)
  const [pagoId, setPagoId] = useState(metodosPago[0].id)
  const [errores, setErrores] = useState({})
  const [pedidoConfirmado, setPedidoConfirmado] = useState(null)

  const lineasPedido = lineas.filter((linea) => linea.incluido)
  const hayExcluidos = lineas.some((linea) => !linea.incluido)
  const metodoEntrega = obtenerMetodoEntrega(entregaId)
  const metodoPago = obtenerMetodoPago(pagoId)
  const resumen = calcularResumenPedido(lineasPedido, metodoEntrega)

  function actualizarCampo(campo, valor) {
    setDatos((actual) => ({ ...actual, [campo]: valor }))
    setErrores((actual) => {
      if (!actual[campo]) return actual
      const nuevos = { ...actual }
      delete nuevos[campo]
      return nuevos
    })
  }

  function seleccionarEntrega(nuevoMetodo) {
    setEntregaId(nuevoMetodo.id)
    setErrores((actual) => {
      const nuevos = { ...actual }
      delete nuevos.metodoEntrega
      delete nuevos.ciudad
      delete nuevos.barrio
      delete nuevos.direccion
      delete nuevos.ubicacionPreferida
      return nuevos
    })

    if (nuevoMetodo.soloCali && !datos.ciudad.trim()) {
      setDatos((actual) => ({ ...actual, ciudad: 'Cali' }))
    }

    if (!nuevoMetodo.soloCali && metodoPago?.soloCali) {
      setPagoId(metodosPago[0].id)
      setErrores((actual) => {
        const nuevos = { ...actual }
        delete nuevos.metodoPago
        return nuevos
      })
    }
  }

  function seleccionarPago(nuevoMetodo) {
    setPagoId(nuevoMetodo.id)
    setErrores((actual) => {
      if (!actual.metodoPago) return actual
      const nuevos = { ...actual }
      delete nuevos.metodoPago
      return nuevos
    })
  }

  function enviarPedido(e) {
    e.preventDefault()

    const validacion = validarDatosPedido(datos, metodoEntrega, metodoPago)

    if (Object.keys(validacion).length > 0) {
      setErrores(validacion)

      const primerCampo = ORDEN_CAMPOS.find((campo) => validacion[campo])
      if (primerCampo) {
        const elemento = document.getElementById(`pedido-${primerCampo}`)
        elemento?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        elemento?.focus?.()
      }

      return
    }

    const comprador = {
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      telefono: datos.telefono.trim(),
      telefonoAlternativo: datos.telefonoAlternativo.trim(),
      correo: datos.correo.trim(),
      ciudad: datos.ciudad.trim(),
      barrio: datos.barrio.trim(),
      direccion: datos.direccion.trim(),
      ubicacionPreferida: datos.ubicacionPreferida.trim(),
      referencia: datos.referencia.trim(),
      notas: datos.notas.trim(),
    }

    setPedidoConfirmado({
      codigo: generarCodigoPedido(),
      fecha: new Date().toISOString(),
      comprador,
      metodoEntrega,
      metodoPago,
      lineas: lineasPedido,
      resumen,
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function editarPedido() {
    setPedidoConfirmado(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (pedidoConfirmado) {
    return (
      <PedidoConfirmacion
        pedido={pedidoConfirmado}
        bolsaTieneProductos={lineas.length > 0}
        editarPedido={editarPedido}
        vaciarBolsa={vaciarBolsa}
        volverAlCatalogo={volverAlCatalogo}
      />
    )
  }

  if (lineasPedido.length === 0) {
    return (
      <section className="order-section">
        <div className="order-empty-state">
          <p className="eyebrow">TU PEDIDO</p>
          <h1>No hay productos disponibles para pedir</h1>
          <p>
            Agrega al menos un producto disponible a tu bolsa para continuar con
            el pedido.
          </p>
          <button
            type="button"
            className="order-primary-button compact"
            onClick={volverAlCatalogo}
          >
            Volver al catálogo
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="order-section">
      <button
        type="button"
        className="detail-back"
        onClick={volverAlCatalogo}
      >
        ← Volver al catálogo
      </button>

      <div className="order-header">
        <p className="eyebrow">FINALIZAR COMPRA</p>
        <h1>Continuar con mi pedido</h1>
        <p>
          Completa tus datos de contacto y elige cómo prefieres recibir y pagar
          tu pedido.
        </p>
      </div>

      <div className="order-steps" aria-label="Progreso del pedido">
        <span className="order-step active" aria-current="step">
          <strong>1</strong>
          Datos y entrega
        </span>
        <span className="order-step-divider" aria-hidden="true" />
        <span className="order-step">
          <strong>2</strong>
          Confirmación
        </span>
      </div>

      <div className="order-layout">
        <form id="pedido-form" className="order-form" onSubmit={enviarPedido} noValidate>
          {Object.keys(errores).length > 0 && (
            <div className="order-error-banner" role="alert">
              Por favor revisa los campos marcados antes de confirmar tu pedido.
            </div>
          )}

          {/* DATOS DEL COMPRADOR */}
          <fieldset className="order-card">
            <legend>1. Datos del comprador</legend>

            <div className="order-fields-grid">
              <div className="order-field">
                <label htmlFor="pedido-nombre">Nombre *</label>
                <input
                  id="pedido-nombre"
                  type="text"
                  autoComplete="given-name"
                  placeholder="Ej. Valentina"
                  value={datos.nombre}
                  onChange={(e) => actualizarCampo('nombre', e.target.value)}
                  aria-invalid={Boolean(errores.nombre)}
                />
                {errores.nombre && (
                  <span className="field-error">{errores.nombre}</span>
                )}
              </div>

              <div className="order-field">
                <label htmlFor="pedido-apellido">Apellido *</label>
                <input
                  id="pedido-apellido"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Ej. Gómez"
                  value={datos.apellido}
                  onChange={(e) => actualizarCampo('apellido', e.target.value)}
                  aria-invalid={Boolean(errores.apellido)}
                />
                {errores.apellido && (
                  <span className="field-error">{errores.apellido}</span>
                )}
              </div>

              <div className="order-field">
                <label htmlFor="pedido-telefono">
                  WhatsApp / Teléfono principal *
                </label>
                <input
                  id="pedido-telefono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Ej. 300 123 4567"
                  value={datos.telefono}
                  onChange={(e) => actualizarCampo('telefono', e.target.value)}
                  aria-invalid={Boolean(errores.telefono)}
                />
                {errores.telefono && (
                  <span className="field-error">{errores.telefono}</span>
                )}
              </div>

              <div className="order-field">
                <label htmlFor="pedido-telefonoAlternativo">
                  Teléfono alternativo (opcional)
                </label>
                <input
                  id="pedido-telefonoAlternativo"
                  type="tel"
                  placeholder="Otro número de contacto"
                  value={datos.telefonoAlternativo}
                  onChange={(e) =>
                    actualizarCampo('telefonoAlternativo', e.target.value)
                  }
                  aria-invalid={Boolean(errores.telefonoAlternativo)}
                />
                {errores.telefonoAlternativo && (
                  <span className="field-error">
                    {errores.telefonoAlternativo}
                  </span>
                )}
              </div>

              <div className="order-field full">
                <label htmlFor="pedido-correo">Correo electrónico *</label>
                <input
                  id="pedido-correo"
                  type="email"
                  autoComplete="email"
                  placeholder="Ej. valentina@correo.com"
                  value={datos.correo}
                  onChange={(e) => actualizarCampo('correo', e.target.value)}
                  aria-invalid={Boolean(errores.correo)}
                />
                {errores.correo && (
                  <span className="field-error">{errores.correo}</span>
                )}
              </div>
            </div>
          </fieldset>

          {/* MÉTODO DE ENTREGA */}
          <fieldset className="order-card" id="pedido-metodoEntrega">
            <legend>2. Método de entrega</legend>

            <div className="order-option-list">
              {metodosEntrega.map((metodo) => {
                const activo = metodo.id === entregaId

                return (
                  <label
                    key={metodo.id}
                    className={`order-option ${activo ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="metodoEntrega"
                      checked={activo}
                      onChange={() => seleccionarEntrega(metodo)}
                    />
                    <div className="order-option-body">
                      <div className="order-option-top">
                        <strong>{metodo.nombre}</strong>
                        <span className="order-option-price">
                          {metodo.precio === 0
                            ? 'Gratis'
                            : formatearPrecio(metodo.precio)}
                          {metodo.esPlaceholder && (
                            <small className="order-placeholder-tag">
                              Referencial
                            </small>
                          )}
                        </span>
                      </div>
                      <p>{metodo.descripcion}</p>
                      <small>{metodo.tiempoEstimado}</small>
                    </div>
                  </label>
                )
              })}
            </div>

            {errores.metodoEntrega && (
              <span className="field-error">{errores.metodoEntrega}</span>
            )}

            <p className="order-helper-note">{notaPreciosEnvio}</p>
          </fieldset>

          {/* UBICACIÓN */}
          <fieldset className="order-card">
            <legend>3. Ubicación de entrega</legend>

            <div className="order-fields-grid">
              <div className="order-field">
                <label htmlFor="pedido-ciudad">Ciudad *</label>
                <input
                  id="pedido-ciudad"
                  type="text"
                  autoComplete="address-level2"
                  placeholder={
                    metodoEntrega?.soloCali ? 'Cali' : 'Ej. Medellín, Bogotá...'
                  }
                  value={datos.ciudad}
                  onChange={(e) => actualizarCampo('ciudad', e.target.value)}
                  aria-invalid={Boolean(errores.ciudad)}
                />
                {errores.ciudad && (
                  <span className="field-error">{errores.ciudad}</span>
                )}
              </div>

              {metodoEntrega?.requiereDireccion ? (
                <>
                  <div className="order-field">
                    <label htmlFor="pedido-barrio">Barrio / sector *</label>
                    <input
                      id="pedido-barrio"
                      type="text"
                      placeholder="Ej. Ciudad Jardín"
                      value={datos.barrio}
                      onChange={(e) =>
                        actualizarCampo('barrio', e.target.value)
                      }
                      aria-invalid={Boolean(errores.barrio)}
                    />
                    {errores.barrio && (
                      <span className="field-error">{errores.barrio}</span>
                    )}
                  </div>

                  <div className="order-field full">
                    <label htmlFor="pedido-direccion">
                      Dirección completa *
                    </label>
                    <input
                      id="pedido-direccion"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Ej. Cra 100 # 15-20, Apto 402"
                      value={datos.direccion}
                      onChange={(e) =>
                        actualizarCampo('direccion', e.target.value)
                      }
                      aria-invalid={Boolean(errores.direccion)}
                    />
                    {errores.direccion && (
                      <span className="field-error">{errores.direccion}</span>
                    )}
                  </div>
                </>
              ) : (
                <div className="order-field">
                  <label htmlFor="pedido-ubicacionPreferida">
                    Punto de encuentro / zona preferida *
                  </label>
                  <input
                    id="pedido-ubicacionPreferida"
                    type="text"
                    placeholder="Ej. Centro comercial, norte o sur de Cali"
                    value={datos.ubicacionPreferida}
                    onChange={(e) =>
                      actualizarCampo('ubicacionPreferida', e.target.value)
                    }
                    aria-invalid={Boolean(errores.ubicacionPreferida)}
                  />
                  {errores.ubicacionPreferida && (
                    <span className="field-error">
                      {errores.ubicacionPreferida}
                    </span>
                  )}
                </div>
              )}

              <div className="order-field full">
                <label htmlFor="pedido-referencia">
                  Indicaciones adicionales (opcional)
                </label>
                <input
                  id="pedido-referencia"
                  type="text"
                  placeholder={
                    metodoEntrega?.requiereDireccion
                      ? 'Ej. Torre, portería, punto de referencia'
                      : 'Ej. Horario en el que puedes recoger'
                  }
                  value={datos.referencia}
                  onChange={(e) =>
                    actualizarCampo('referencia', e.target.value)
                  }
                />
              </div>
            </div>
          </fieldset>

          {/* MÉTODO DE PAGO */}
          <fieldset className="order-card" id="pedido-metodoPago">
            <legend>4. Método de pago</legend>

            <div className="order-option-list">
              {metodosPago.map((metodo) => {
                const deshabilitado =
                  metodo.soloCali && metodoEntrega && !metodoEntrega.soloCali
                const activo = metodo.id === pagoId && !deshabilitado

                return (
                  <label
                    key={metodo.id}
                    className={`order-option ${activo ? 'selected' : ''} ${
                      deshabilitado ? 'disabled' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="metodoPago"
                      checked={activo}
                      disabled={deshabilitado}
                      onChange={() => seleccionarPago(metodo)}
                    />
                    <div className="order-option-body">
                      <div className="order-option-top">
                        <strong>{metodo.nombre}</strong>
                        {deshabilitado && (
                          <small className="order-unavailable-tag">
                            Solo Cali
                          </small>
                        )}
                      </div>
                      <p>{metodo.descripcion}</p>
                    </div>
                  </label>
                )
              })}
            </div>

            {errores.metodoPago && (
              <span className="field-error">{errores.metodoPago}</span>
            )}
          </fieldset>

          {/* NOTAS ADICIONALES */}
          <fieldset className="order-card">
            <legend>5. Notas adicionales (opcional)</legend>

            <div className="order-field full">
              <label htmlFor="pedido-notas">
                Comentarios para Aurora Makeup
              </label>
              <textarea
                id="pedido-notas"
                rows={3}
                placeholder="Ej. Si es para regalo, dudas sobre un tono o horario preferido de entrega..."
                value={datos.notas}
                onChange={(e) => actualizarCampo('notas', e.target.value)}
              />
            </div>
          </fieldset>

          <button type="submit" className="order-primary-button order-submit-mobile">
            Confirmar pedido
          </button>
        </form>

        {/* RESUMEN DEL PEDIDO */}
        <aside className="order-summary" aria-label="Resumen del pedido">
          <div className="order-summary-header">
            <h2>Resumen ({resumen.unidades})</h2>
            <button
              type="button"
              className="order-text-button"
              onClick={abrirBolsa}
            >
              Editar bolsa
            </button>
          </div>

          {hayExcluidos && (
            <p className="order-notice-inline">
              Los productos agotados o no disponibles de tu bolsa no se incluyen
              en este pedido.
            </p>
          )}

          <div className="order-summary-items">
            {lineasPedido.map((producto) => (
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
                        style={{
                          backgroundColor: producto.tonoSeleccionado.color,
                        }}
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
                Envío
                {metodoEntrega?.esPlaceholder && (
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

          <button
            type="submit"
            form="pedido-form"
            className="order-primary-button order-submit-desktop"
          >
            Confirmar pedido
          </button>

          <p className="order-summary-footnote">
            En el siguiente paso verás tu página de confirmación para revisar
            todo y enviarlo por WhatsApp.
          </p>
        </aside>
      </div>
    </section>
  )
}

export default Pedido
