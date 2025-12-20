import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../store'

type GastosPorCategoria = Record<string, number>

const getTransacoes = (state: RootState) => state.transacoes.transacoes

export const gastosPorCategoriaSelector = createSelector(
    [getTransacoes],
    (transacoes) => {
        return transacoes
            .filter((transacao) => transacao.tipo === 'despesa')
            .reduce<GastosPorCategoria>((valorAcumulado, transacao) => {
                valorAcumulado[transacao.categoria] =
                    (valorAcumulado[transacao.categoria] || 0) + transacao.valor

                return valorAcumulado
            }, {})
    },
)
