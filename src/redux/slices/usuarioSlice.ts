import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Usuario } from '@/types/Usuario'

type UsuarioBase = Omit<Usuario, 'orcamentoDiario'>

const initialState: Usuario = {
    nome: '',
    renda: '',
    objetivoFinanceiro: 'economizar',
    orcamentoDiario: 0,
}

const usuarioSlice = createSlice({
    name: 'usuario',
    initialState,
    reducers: {
        defineUsuario: (state, action: PayloadAction<UsuarioBase>) => {
            const { nome, renda, objetivoFinanceiro } = action.payload

            state.nome = nome
            state.renda = renda
            state.objetivoFinanceiro = objetivoFinanceiro
        },
        defineOrcamentoDiario: (state, action: PayloadAction<string>) => {
            const renda = action.payload

            const rendaNumerica = parseFloat(renda)

            state.renda = rendaNumerica.toString()

            state.orcamentoDiario = Math.floor(rendaNumerica / 30)
        },
    },
})

export const { defineUsuario, defineOrcamentoDiario } = usuarioSlice.actions

export default usuarioSlice.reducer
