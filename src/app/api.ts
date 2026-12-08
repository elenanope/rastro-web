import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  Listing,
  ListingFilters,
  ListingSummary,
  NewListing,
  NewOffer,
  Offer,
} from "./types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Listing", "Offer"],
  endpoints: (builder) => ({
    // GET /listings?category=Cars&city=Valencia&maxPrice=500
    getListings: builder.query<ListingSummary[], ListingFilters>({
      query: ({ category, city, maxPrice }) => ({
        url: "/listings",
        // params: RTK Query monta el ?category=...&city=... (y se salta los que son undefined)
        // Mi API ya los devuelve del más nuevo al más viejo
        params: { category, city, maxPrice },
      }),
      providesTags: ["Listing"],
    }),

    // GET /listings/:id
    getListing: builder.query<Listing, string>({
      query: (id) => `/listings/${id}`,
      providesTags: ["Listing"],
    }),

    // GET /listings/:id/offers (las ofertas de un anuncio)
    getOffers: builder.query<Offer[], string>({
      query: (listingId) => `/listings/${listingId}/offers`,
      providesTags: ["Offer"],
    }),

    // POST /offers
    createOffer: builder.mutation<Offer, NewOffer>({
      query: (newOffer) => ({ url: "/offers", method: "POST", body: newOffer }),
      invalidatesTags: ["Offer"], // las ofertas están viejas: RTK Query las vuelve a pedir
    }),

    // POST /listings
    createListing: builder.mutation<Listing, NewListing>({
      query: (newListing) => ({ url: "/listings", method: "POST", body: newListing }),
      invalidatesTags: ["Listing"], // el listado está viejo: RTK Query lo vuelve a pedir
    }),

    // PATCH /listings/:id  (solo el precio)
    updatePrice: builder.mutation<Listing, { id: string; price: number }>({
      query: ({ id, price }) => ({ url: `/listings/${id}`, method: "PATCH", body: { price } }),
      invalidatesTags: ["Listing"],
    }),

    // DELETE /listings/:id. No usamos lo que devuelve: void
    deleteListing: builder.mutation<void, string>({
      query: (id) => ({ url: `/listings/${id}`, method: "DELETE" }),
      invalidatesTags: ["Listing"],
    }),
  }),
});

export const {
  useGetListingsQuery,
  useGetListingQuery,
  useGetOffersQuery,
  useCreateOfferMutation,
  useCreateListingMutation,
  useUpdatePriceMutation,
  useDeleteListingMutation,
} = api;
