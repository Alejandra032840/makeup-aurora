function PiePagina() {
  return (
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
  )
}

export default PiePagina
