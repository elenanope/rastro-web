## Pregunta 1
`changeFilter` hace una copia con `new URLSearchParams(searchParams)` en vez de cambiar `searchParams` directamente porque si lo cambiara directamente con `searchParams.set(...)`, sería el mismo objeto, y React no se enteraría del cambio ni volvería a pintar. Además, estaría modificando el estado actual en lugar de describir el siguiente.

## Pregunta 2
La lista se entera de que hay una oferta nueva por la caché de RTK Query y las etiquetas. getOffers tiene providesTags: ["Offer"] y createOffer tiene invalidatesTags: ["Offer"], así cuando OfferForm crea una oferta, RTK Query marca como desactualizadas las consultas con esa etiqueta y vuelve a pedir GET /offers.

## Pregunta 3
Al cambiar a Luis, aparece el panel "Tu anuncio", pero al cambiar a Ana, sale el formulario de oferta. 

La ficha se entera porque llama a useCurrentUser(): cuando changeUser cambia el estado del CurrentUserProvider, React vuelve a pintar todos los componentes que leen ese contexto, aunque no reciban nada por props. 

El anuncio no se vuelve a pedir: en la pestaña Red no sale ningún GET /listings/... nuevo. useGetListingQuery(id) tiene el mismo id, así que RTK Query usa lo que ya tiene en caché. Solo se recalcula isSeller.

## Pregunta 4
El navegador solo deja hacer sin preguntar peticiones como GET, HEAD o POST con cabeceras básicas. Para cualquier otra, primero manda un OPTIONS (la petición previa, preflight) y solo sigue si la API le dice que ese método y esas cabeceras están permitidos.

Sin PATCH, fallaría cambiar el precio (PATCH /listings/:id en SellerPanel).
Sin DELETE, fallaría borrar un anuncio (DELETE /listings/:id).
Sin Content-Type, fallarían los POST con JSON, ofertar y publicar.

## Pregunta 5
Al volver a la ficha desde el listado no sube porque RTK Query ya tiene el anuncio en el caché y no hace un GET /listings/:id nuevo. 

Si la petición no llega a la API, la API no suma la visita, por eso al recargar, la página arranca de cero, se vuelve a pedir el anuncio y la API suma una visita.

## Diario de errores
| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Al pulsar un anuncio, "Ese anuncio no existe." En Red, `GET /listings/undefined` → 400. Aviso de la `key` en la consola | MongoDB llama al id `_id`, no `id`: `listing.id` era `undefined` | `types.ts`: `_id`. `ListingCard`, `ListingsPage`, `ListingDetailPage`, `SellerPanel`, `OfferList` y `NewListingPage`: `listing._id` / `offer._id` | Al hacer GET /api/listings/undefined me da 400, y en la consola sale un aviso de la key, pero en Red, la API devuelve "_id": "670…", ¿por qué listing.id es undefined? Explícame el porqué antes del código. |
| Móviles hasta 200 € sacaba también el iPhone (380 €) | Mi API lee `?maxPrice=`, no `price:lte` (eso era de json-server), y lo ignoraba | `getListings` en `api.ts`: `params: { category, city, maxPrice }` | Al pedir GET /api/listings?category=Phones&price:lte=200 me sale el iPhone de 380 €, ¿por qué pasa esto? |
| La ficha del Seat decía "Ofertas (0)". En Red, 404 `No existe la ruta GET /api/offers?...` | En mi API las ofertas de un anuncio están en `GET /listings/:id/offers` | `getOffers` en `api.ts`: `` `/listings/${listingId}/offers` ``. El tipo `Offer` lleva `listing: { id, title, price }` | Sin IA |
| Ofertar daba 400 `buyerId no tiene un formato válido` | Mi `POST /offers` espera `{ listingId, buyerId, amount }`; el estado, la fecha y el nombre los pone la API | `OfferForm.tsx` y `NewOffer` en `types.ts` | Al ofertar, la API responde 400 buyerId no tiene un formato válido. ¿Qué tipo de formato tengo que mandar? |
| Publicar daba 400 `sellerId no tiene un formato válido` | Mi `POST /listings` espera `sellerId`, no `seller`; el estado, la fecha y las visitas los pone la API | `NewListingPage.tsx` y `NewListing` en `types.ts` | Al publicar, me da 400 sellerId no tiene un formato válido.¿Qué campos espera el POST /listings? |