# Rastro web

Web de compraventa de segunda mano hecha con React + TypeScript + Vite. Se pueden buscar anuncios con filtros, ver su ficha, hacer ofertas y publicar anuncios. El vendedor puede cambiar el precio de su anuncio o borrarlo.

No hay login: el usuario actual se elige con el desplegable "Soy" de la cabecera.

**Web publicada:** https://rastro-elenanope.netlify.app (conectada con la API de Render: https://api-rastro-elenanope.onrender.com/api)

> La API está en el plan gratis de Render: si lleva un rato sin uso, la primera carga puede tardar hasta un minuto.

Tecnologías: React, React Router, Redux Toolkit + RTK Query, Context, React Hook Form + Zod y CSS Modules.

## Cómo arrancarla

Necesitas Node.js 24.

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api
```

Después, en dos terminales:

```bash
npm run dev   # en api-rastro: la API de Express, en http://localhost:3000 (con MongoDB arrancado)
npm run dev   # aquí: la web, en http://localhost:5173
```

La versión con json-server está en la etiqueta `v1-json-server`: allí `VITE_API_URL=http://localhost:3001` y `npm run api` arranca json-server con `db.json`.

## Otros comandos

```bash
npm run lint    # oxlint
npm run build   # comprueba los tipos y genera dist/
```

## Páginas

### Listado con filtros (`/?category=Phones&maxPrice=200`)

![Listado con filtros](docs/screenshots/listings-filters.png)

### Ficha como comprador (`/listings/:id`)

![Ficha como comprador](docs/screenshots/detail-buyer.png)

### Ficha como vendedor (`/listings/:id`)

![Ficha como vendedor](docs/screenshots/detail-seller.png)

### Publicar un anuncio (`/listings/new`)

![Publicar un anuncio](docs/screenshots/new-listing.png)
