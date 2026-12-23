
import base from '../assets/productos/Base.png'
import brochas from '../assets/productos/Brochas.png'
import corrector from '../assets/productos/Corrector.png'
import gloss from '../assets/productos/Gloss.png'
import pestanina from '../assets/productos/Pestañina.png'
import rubor from '../assets/productos/Rubor.png'

const productos = [
  {
    id: 1,
    nombre: 'Base de maquillaje',
    marca: 'Por definir',
    referencia: 'BASE-001',
    categoria: 'Rostro',
    presentacion: 'Líquida',
    precio: 35000,
    disponibilidad: 'Disponible',
    tonos: [],
    imagen: base,
  },
  {
    id: 2,
    nombre: 'Corrector líquido',
    marca: 'Por definir',
    referencia: 'COR-001',
    categoria: 'Rostro',
    presentacion: 'Líquida',
    precio: 22000,
    disponibilidad: 'Por confirmar',
    tonos: [],
    imagen: corrector,
  },
  {
    id: 3,
    nombre: 'Brillo labial',
    marca: 'Por definir',
    referencia: 'GLO-001',
    categoria: 'Labios',
    presentacion: 'Líquida',
    precio: 18000,
    disponibilidad: 'Agotado',
    tonos: [],
    imagen: gloss,
  },
  {
    id: 4,
    nombre: 'Máscara de pestañas',
    marca: 'Por definir',
    referencia: 'PES-001',
    categoria: 'Ojos',
    presentacion: 'Máscara',
    precio: 25000,
    disponibilidad: 'Disponible',
    tonos: [],
    imagen: pestanina,
  },
  {
    id: 5,
    nombre: 'Rubor compacto',
    marca: 'Por definir',
    referencia: 'RUB-001',
    categoria: 'Rostro',
    presentacion: 'Compacta',
    precio: 20000,
    disponibilidad: 'Disponible',
    tonos: [
      {
        id: 'rosa-claro',
        nombre: 'Rosa claro',
        color: '#E8A1B0',
        disponibilidad: 'Disponible',
      },
      {
        id: 'durazno',
        nombre: 'Durazno',
        color: '#EFA77F',
        disponibilidad: 'Disponible',
      },
      {
        id: 'terracota',
        nombre: 'Terracota',
        color: '#B96550',
        disponibilidad: 'Por confirmar',
      },
      {
        id: 'rosa-viejo',
        nombre: 'Rosa viejo',
        color: '#B9788D',
        disponibilidad: 'Agotado',
      },
    ],
    imagen: rubor,
  },
  {
    id: 6,
    nombre: 'Brochas de maquillaje',
    marca: 'Por definir',
    referencia: 'BRO-001',
    categoria: 'Accesorios',
    presentacion: 'Set de brochas',
    precio: 30000,
    disponibilidad: 'Por confirmar',
    tonos: [],
    imagen: brochas,
  },
]

export default productos
