import { combineReducers } from '@reduxjs/toolkit'
import usuarioSlice from './slices/usuarioSlice'
import objetivosSlice from './slices/objetivosSlice'
import transacoesSlice from './slices/transacoesSlice'
import contasSlice from './slices/contasSlice'

const rootReducer = combineReducers({
    usuario: usuarioSlice,
    objetivos: objetivosSlice,
    transacoes: transacoesSlice,
    contas: contasSlice,
})

export default rootReducer
