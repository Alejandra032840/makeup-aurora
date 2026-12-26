// MÉTODOS DE ENTREGA (LOS PRECIOS SON REFERENCIALES / PLACEHOLDER)
export const metodosEntrega = [
  {
    id: 'domicilio-cali',
    nombre: 'Domicilio en Cali',
    descripcion: 'Entrega en la puerta de tu casa u oficina dentro del área urbana de Cali.',
    tiempoEstimado: 'Mismo día o siguiente día hábil',
    precio: 10000,
    esPlaceholder: true,
    soloCali: true,
    requiereDireccion: true,
  },
  {
    id: 'envio-nacional',
    nombre: 'Envío nacional',
    descripcion: 'Despacho por transportadora a otras ciudades y municipios de Colombia.',
    tiempoEstimado: '2 a 5 días hábiles',
    precio: 16000,
    esPlaceholder: true,
    soloCali: false,
    requiereDireccion: true,
  },
  {
    id: 'punto-encuentro',
    nombre: 'Punto de encuentro / recoger en Cali',
    descripcion: 'Acordamos fecha, hora y lugar de entrega en Cali sin costo adicional.',
    tiempoEstimado: 'A coordinar por WhatsApp',
    precio: 0,
    esPlaceholder: false,
    soloCali: true,
    requiereDireccion: false,
  },
]

// MÉTODOS DE PAGO DISPONIBLES
export const metodosPago = [
  {
    id: 'transferencia',
    nombre: 'Transferencia (Nequi / Daviplata / banco)',
    descripcion: 'Te enviaremos los datos de pago por WhatsApp al confirmar tu pedido.',
    soloCali: false,
  },
  {
    id: 'contra-entrega',
    nombre: 'Efectivo contra entrega',
    descripcion: 'Pagas en efectivo al recibir tu pedido (disponible solo en Cali).',
    soloCali: true,
  },
  {
    id: 'coordinar-whatsapp',
    nombre: 'Por coordinar en WhatsApp',
    descripcion: 'Definimos juntos la forma de pago que mejor te funcione.',
    soloCali: false,
  },
]

export const notaPreciosEnvio =
  'Los valores de envío mostrados son referenciales y se confirmarán contigo por WhatsApp antes del pago.'
