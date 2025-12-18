export type ObjetivoFinanceiro = 'economizar' | 'investir' | 'controlar-gastos'

export interface Usuario {
    nome: string
    renda: string
    objetivoFinanceiro: ObjetivoFinanceiro
    orcamentoDiario: number
}
