import type { ObjetivoFinanceiro } from '@/types/ObjetivoFinanceiro'

export interface Usuario {
    nome: string
    renda: string
    objetivoFinanceiro: ObjetivoFinanceiro
    orcamentoDiario: number
}
