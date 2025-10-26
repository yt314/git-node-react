import apiSlice from "../../app/apiSlice";

const userApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        loginUser: build.mutation({
            query:(details)=>({
                url:'/api/user/login',
                method:"POST",
                body:details
            })
        }),

        registerUser: build.mutation({
            query:(details)=>({
                url:`/api/user/register`,
                method:"POST",
                body:details
            })
        }),

    }),
})

export const {useLoginUserMutation,
              useRegisterUserMutation} = userApiSlice