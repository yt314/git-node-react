import apiSlice from "../../app/apiSlice";


const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllProducts: build.query({
            query:()=>({
                url:'/api/product'
            }),
            providesTags:["allProducts"]
        }),

        getProductById: build.query({
            query:(_id)=>({
                url:`/api/product/product/${_id}`
            }),
            providesTags:["allProducts"]
        }),
        
        getProductsByType: build.query({
            query:(type)=>({
                url:`/api/product/${type}`
            }),
            providesTags:["allProducts"]

        }),

        deleteProductById: build.mutation({
            query:(_id)=>({
                url:`/api/product/${_id}`,
                method:"DELETE"
            }),
            invalidatesTags:["allProducts"]
        }),

        updateProductById: build.mutation({
            query:(prod)=>({
                url:'/api/product',
                method:"PUT",
                body: prod
            }),
            invalidatesTags:["allProducts"]
        }),

        createProduct: build.mutation({
            query:(prod)=>({
                url:'/api/product',
                method:"POST",
                body: prod
            }),
            invalidatesTags:["allProducts"]
        }),
    }),
})

export const {useGetAllProductsQuery,
              useGetProductByIdQuery,
              useGetProductsByTypeQuery,
              useDeleteProductByIdMutation,
              useUpdateProductByIdMutation,
              useCreateProductMutation} = productApiSlice