import { createSlice } from '@reduxjs/toolkit'
import type { ObjetivoFinanceiro } from '@/types/ObjetivoFinanceiro'

type ObjetivosState = {
    objetivo: Record<ObjetivoFinanceiro, string>
}

const initialState: ObjetivosState = {
    objetivo: {
        economizar: 'Economizar',
        investir: 'Investir',
        'controlar-gastos': 'Controlar Gastos',
    },
}

const objetivosSlice = createSlice({
    name: 'objetivos',
    initialState,
    reducers: {},
})

export default objetivosSlice.reducer
