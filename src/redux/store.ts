import { configureStore } from '@reduxjs/toolkit'
import usuarioSlice from './slices/usuarioSlice'

export const store = configureStore({
    reducer: {
        usuario: usuarioSlice,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
