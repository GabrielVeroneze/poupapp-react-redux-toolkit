import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Usuario } from '@/types/Usuario'
import type { TransacaoDados } from '@/types/TransacaoDados'
import type { ContaBancaria } from '@/types/ContaBancaria'

type UsuarioPayload = Omit<Usuario, 'orcamentoDiario'>
type TransacaoPayload = Pick<TransacaoDados, 'valor' | 'tipo'>
type SaldoPayload = ContaBancaria['saldo']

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
        defineUsuario: (state, action: PayloadAction<UsuarioPayload>) => {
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
        atualizaOrcamento: (state, action: PayloadAction<TransacaoPayload>) => {
            let valor = action.payload.valor

            if (action.payload.tipo !== 'receita') {
                valor = -valor
            }

            state.orcamentoDiario += valor
        },
        atualizaSaldoOrcamento: (
            state,
            action: PayloadAction<SaldoPayload>,
        ) => {
            const saldo = action.payload

            state.orcamentoDiario += saldo
        },
    },
})

export const {
    defineUsuario,
    defineOrcamentoDiario,
    atualizaOrcamento,
    atualizaSaldoOrcamento,
} = usuarioSlice.actions

export default usuarioSlice.reducer
