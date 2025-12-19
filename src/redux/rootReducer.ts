import { combineReducers } from '@reduxjs/toolkit'
import usuarioSlice from './slices/usuarioSlice'
import objetivosSlice from './slices/objetivosSlice'
import transacoesSlice from './slices/transacoesSlice'

const rootReducer = combineReducers({
    usuario: usuarioSlice,
    objetivos: objetivosSlice,
    transacoes: transacoesSlice,
})

export default rootReducer
