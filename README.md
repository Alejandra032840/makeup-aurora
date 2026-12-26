# Aurora Makeup

Tienda web de maquillaje de Aurora Makeup (Cali, Colombia). Permite ver el catálogo, elegir tonos, armar una bolsa de compras y enviar el pedido por WhatsApp.

Sitio en vivo: https://makeup-aurora.vercel.app

## Cómo ejecutarla

Está hecha con React y Vite, y no tiene backend. Necesitas Node.js 22.12 o superior.

```bash
cd frontend
npm install
npm run dev
```

Otros comandos, también dentro de `frontend/`:

| Comando | Para qué sirve |
| --- | --- |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Muestra en local la versión de producción |
| `npm run lint` | Revisa el código |

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Productos, precios, tonos y disponibilidad | `frontend/src/data/productos.js` |
| Métodos y precios de envío, métodos de pago | `frontend/src/data/pedido.js` |
| Fotos de los productos | `frontend/src/assets/productos/` |
| Número de WhatsApp | `frontend/src/data/contacto.js` |
| Instagram, ubicación y correo | `frontend/src/components/PiePagina.jsx` |

### Productos

- `id`: debe ser único y no cambiar, porque las bolsas guardadas lo usan para reconocer el producto.
- `precio`: en pesos colombianos, sin puntos ni símbolo (por ejemplo, `35000`).
- `disponibilidad`: `Disponible`, `Por confirmar`, `Agotado` o `Descontinuado`. Los dos últimos no se pueden pedir.
- `tonos`: lista vacía (`[]`) si el producto no tiene. En el catálogo solo se pueden elegir los tonos con disponibilidad `Disponible`.

### WhatsApp

En `contacto.js`, `numero` va con el indicativo del país y sin espacios ni `+`; `texto` es como se muestra en la página.

## Publicación

Vercel publica automáticamente los cambios que llegan a `main`.
