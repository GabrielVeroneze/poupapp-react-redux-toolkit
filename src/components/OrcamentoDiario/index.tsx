import { useSelector } from 'react-redux'
import { formatador } from '@/utils/formatadorMoeda'
import type { RootState } from '@/redux/store'
import Cartao from '@/components/Cartao'
import CartaoCabecalho from '@/components/Cartao/CartaoCabecalho'
import CartaoCorpo from '@/components/Cartao/CartaoCorpo'
import Descricao from '@/components/Cartao/Descricao'

const OrcamentoDiario = () => {
    const orcamentoDiario = useSelector(
        (state: RootState) => state.usuario.orcamentoDiario,
    )

    return (
        <Cartao>
            <CartaoCabecalho>Orçamento diário disponível</CartaoCabecalho>
            <CartaoCorpo>
                <Descricao>{formatador.format(orcamentoDiario)}</Descricao>
            </CartaoCorpo>
        </Cartao>
    )
}
export default OrcamentoDiario
