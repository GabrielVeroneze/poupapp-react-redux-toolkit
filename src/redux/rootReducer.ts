import { combineReducers } from '@reduxjs/toolkit'
import usuarioSlice from './slices/usuarioSlice'
import objetivosSlice from './slices/objetivosSlice'

const rootReducer = combineReducers({
    usuario: usuarioSlice,
    objetivos: objetivosSlice,
})

export default rootReducer
