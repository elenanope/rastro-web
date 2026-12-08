## Pregunta 1
`changeFilter` hace una copia con `new URLSearchParams(searchParams)` en vez de cambiar `searchParams` directamente porque si lo cambiara directamente con `searchParams.set(...)`, sería el mismo objeto, y React no se enteraría del cambio ni volvería a pintar. Además, estaría modificando el estado actual en lugar de describir el siguiente.

## Pregunta 2
La lista se entera de que hay una oferta nueva por la caché de RTK Query y las etiquetas. getOffers tiene providesTags: ["Offer"] y createOffer tiene invalidatesTags: ["Offer"], así cuando OfferForm crea una oferta, RTK Query marca como desactualizadas las consultas con esa etiqueta y vuelve a pedir GET /offers.

## Pregunta 3
Al cambiar a Luis, aparece el panel "Tu anuncio", pero al cambiar a Ana, sale el formulario de oferta. 

La ficha se entera porque llama a useCurrentUser(): cuando changeUser cambia el estado del CurrentUserProvider, React vuelve a pintar todos los componentes que leen ese contexto, aunque no reciban nada por props. 

El anuncio no se vuelve a pedir: en la pestaña Red no sale ningún GET /listings/... nuevo. useGetListingQuery(id) tiene el mismo id, así que RTK Query usa lo que ya tiene en caché. Solo se recalcula isSeller.