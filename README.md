# Rastro web

Web de compraventa de segunda mano hecha con React + TypeScript + Vite. Se pueden buscar anuncios con filtros, ver su ficha, hacer ofertas y publicar anuncios. El vendedor puede cambiar el precio de su anuncio o borrarlo.

No hay login: el usuario actual se elige con el desplegable "Soy" de la cabecera.

Tecnologías: React, React Router, Redux Toolkit + RTK Query, Context, React Hook Form + Zod y CSS Modules.

## Cómo arrancarla

Necesitas Node.js 24.

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3001
```

Después, en dos terminales:

```bash
npm run api   # json-server con los datos de db.json, en http://localhost:3001
npm run dev   # la web, en http://localhost:5173
```

Si `db.json` se llena de pruebas, cópiale encima `db.initial.json`.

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
