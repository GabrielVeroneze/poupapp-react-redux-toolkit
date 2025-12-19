import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Usuario } from '@/types/Usuario'
import type { TransacaoDados } from '@/types/TransacaoDados'

type UsuarioBase = Omit<Usuario, 'orcamentoDiario'>
type Transacao = Pick<TransacaoDados, 'valor' | 'tipo'>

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
        atualizaOrcamento: (state, action: PayloadAction<Transacao>) => {
            let valor = action.payload.valor

            if (action.payload.tipo !== 'receita') {
                valor = -valor
            }

            state.orcamentoDiario += valor
        },
    },
})

export const { defineUsuario, defineOrcamentoDiario, atualizaOrcamento } =
    usuarioSlice.actions

export default usuarioSlice.reducer
