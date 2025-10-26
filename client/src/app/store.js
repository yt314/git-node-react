import { configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import apiSlice from "./apiSlice"
import userSliceReducer from "../features/user/userSlice"


const store = configureStore({

    reducer: {
        user: userSliceReducer,
        [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true
})

export default store
setupListeners(store.dispatch)