import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { TransacaoDados } from '@/types/TransacaoDados'

type TransacoesState = {
    transacoes: TransacaoDados[]
}

type NovaTransacao = Omit<TransacaoDados, 'id'>

const initialState: TransacoesState = {
    transacoes: [],
}

const transacoesSlice = createSlice({
    name: 'transacoes',
    initialState,
    reducers: {
        adicionaTransacao: (state, action: PayloadAction<NovaTransacao>) => {
            const novaTransacao: TransacaoDados = {
                ...action.payload,
                id: crypto.randomUUID(),
            }

            state.transacoes.push(novaTransacao)
        },
    },
})

export const { adicionaTransacao } = transacoesSlice.actions

export default transacoesSlice.reducer
