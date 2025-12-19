import { Container, Movimentacoes, Orcamento } from './styled'
import type { TransacaoDados } from '@/types/TransacaoDados'
import type { ContaBancaria } from '@/types/ContaBancaria'
import BarraLateral from '@/components/BarraLateral'
import BarraPesquisa from '@/components/BarraPesquisa'
import SaudacaoUsuario from '@/components/SaudacaoUsuario'
import OrcamentoDiario from '@/components/OrcamentoDiario'
import MetaFinanceira from '@/components/MetaFinanceira'
import Transacoes from '@/components/Transacoes'
import Contas from '@/components/Contas'
import BalancoFinanceiro from '@/components/BalancoFinanceiro'

const transacoes: TransacaoDados[] = [
    {
        id: '41dce965-636a-489c-bdb9-c951f72ab07d',
        nome: 'Compra de supermercado',
        valor: 150,
        tipo: 'despesa',
        categoria: 'Alimentação',
        data: '2024-10-10',
    },
    {
        id: 'ee89fbeb-4ea9-40cb-b015-2a8066d3f209',
        nome: 'Pagamento de aluguel',
        valor: 1000,
        tipo: 'despesa',
        categoria: 'Moradia',
        data: '2024-10-05',
    },
    {
        id: '42e13b74-b35f-4808-acb9-a9750b8de47c',
        nome: 'Recebimento de salário',
        valor: 3000,
        tipo: 'receita',
        categoria: 'Renda',
        data: '2024-10-01',
    },
]

const contas: ContaBancaria[] = [
    { id: 1, banco: 'Anybank', saldo: 1500 },
    { id: 2, banco: 'Bytebank', saldo: 2500 },
    { id: 3, banco: 'Swiftbank', saldo: 3200 },
]

function Home() {
    return (
        <Container>
            <BarraLateral />
            <BarraPesquisa />
            <SaudacaoUsuario />
            <Orcamento>
                <OrcamentoDiario />
                <MetaFinanceira />
            </Orcamento>
            <Movimentacoes>
                <Transacoes transacoes={transacoes} />
                <Contas contas={contas} />
            </Movimentacoes>
            <BalancoFinanceiro />
        </Container>
    )
}

export default Home
