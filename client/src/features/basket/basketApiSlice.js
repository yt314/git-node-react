import apiSlice from "../../app/apiSlice";

const basketApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({

        getAllBasket: build.query({
            query:(_id)=>({
                url:`/api/basket/${_id}`
            }),
            providesTags:["basket"]
        }),

        DeleteProductFromBasket: build.mutation({
            query:(_id)=>({
                url:`/api/basket/${_id}`,
                method:"DELETE"
            }),
            invalidatesTags:["basket"]
        }),

        AddProductToBasket: build.mutation({
            query:(_id)=>({
                url:`/api/basket/${_id}`,
                method:"POST"
            }),
            invalidatesTags:["basket"]
        }),

        updateProductAmountInBasket: build.mutation({
            query:({ _id, amount })=>({ 
                url:`/api/basket/${_id}`,
                method:"PUT",
                body: { amount } 
            }),
            invalidatesTags:["basket"] 
        }),
    }),
})

export const {useGetAllBasketQuery,
              useDeleteProductFromBasketMutation,
              useAddProductToBasketMutation,
              useUpdateProductAmountInBasketMutation } = basketApiSlice