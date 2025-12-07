import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:3333/api' 
  }),
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: () => '/products/all', // измените с '/products' на '/products/all'
      providesTags: ['Product']
    }),
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Product', id }]
    }),
    getProductsByCategory: builder.query({
      query: (categoryId) => `/categories/${categoryId}/products`,
      providesTags: (result, error, categoryId) => [{ type: 'Product', categoryId }]
    }),
  })
});

export const { 
  useGetAllProductsQuery, 
  useGetProductByIdQuery,
  useGetProductsByCategoryQuery 
} = productApi;