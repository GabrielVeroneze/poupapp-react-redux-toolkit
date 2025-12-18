import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../store'
import type { ObjetivoFinanceiro } from '@/types/Usuario'

const getOrcamentoDiario = (state: RootState) => state.usuario.orcamentoDiario
const getRendaMensal = (state: RootState) => state.usuario.renda
const getObjetivoFinanceiro = (state: RootState) =>
    state.usuario.objetivoFinanceiro

const METAS_POR_OBJETIVO: Record<ObjetivoFinanceiro, number> = {
    economizar: 0.2,
    investir: 0.15,
    'controlar-gastos': 0.8,
}

export const calculaMetaSelector = createSelector(
    [getOrcamentoDiario, getRendaMensal, getObjetivoFinanceiro],
    (orcamentoDiario, rendaMensal, objetivoFinanceiro) => {
        const percentual = METAS_POR_OBJETIVO[objetivoFinanceiro]
        const metaMensal = Number(rendaMensal) * percentual

        if (!metaMensal) return 0

        const progresso =
            objetivoFinanceiro === 'controlar-gastos'
                ? (metaMensal - orcamentoDiario) / metaMensal
                : orcamentoDiario / metaMensal

        return (progresso * 100).toFixed(2)
    },
)
