import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Usuario } from '@/types/Usuario'

const initialState: Usuario = {
    nome: '',
    renda: '',
    objetivoFinanceiro: '',
}

const usuarioSlice = createSlice({
    name: 'usuario',
    initialState,
    reducers: {
        defineUsuario: (state, action: PayloadAction<Usuario>) => {
            const { nome, renda, objetivoFinanceiro } = action.payload

            state.nome = nome
            state.renda = renda
            state.objetivoFinanceiro = objetivoFinanceiro
        },
    },
})

export const { defineUsuario } = usuarioSlice.actions

export default usuarioSlice.reducer
