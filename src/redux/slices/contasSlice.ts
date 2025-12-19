import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ContaBancaria } from '@/types/ContaBancaria'

type ContasState = {
    contas: ContaBancaria[]
}

type NovaConta = Omit<ContaBancaria, 'id'>

const initialState: ContasState = {
    contas: [],
}

const contasSlice = createSlice({
    name: 'contas',
    initialState,
    reducers: {
        adicionaConta: (state, action: PayloadAction<NovaConta>) => {
            const novaConta: ContaBancaria = {
                ...action.payload,
                id: crypto.randomUUID(),
            }

            state.contas.push(novaConta)
        },
    },
})

export const { adicionaConta } = contasSlice.actions

export default contasSlice.reducer
