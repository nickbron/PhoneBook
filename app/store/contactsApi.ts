import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const CONTACTS_URL = "http://localhost:3000/";

export const contactsApi = createApi({
  reducerPath: "contactsApi",
  tagTypes: ["Contacts"],
  baseQuery: fetchBaseQuery({
    baseUrl: CONTACTS_URL,
  }),
  endpoints: (build) => ({
    getContacts: build.query({
      query: (limit = "") => `contacts?${limit && `_limit=${limit}`}`,
      providesTags: ["Contacts"],
    }),
    addContact: build.mutation({
      query: (newContact) => ({
        url: "contacts",
        method: "POST",
        body: newContact,
      }),
      invalidatesTags: ["Contacts"],
    }),
    deleteContact: build.mutation({
      query: (id) => ({
        url: `contacts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contacts"],
    }),
  }),
});
export const {
  useGetContactsQuery,
  useAddContactMutation,
  useDeleteContactMutation,
} = contactsApi;
