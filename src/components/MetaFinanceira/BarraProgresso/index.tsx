import { useSelector } from 'react-redux'
import { calculaMetaSelector } from '@/redux/selectors/calculaMetaSelector'
import { BarraContainer, StyledBarraProgresso, TextoProgresso } from './styled'

const BarraProgresso = () => {
    const progressoMeta = useSelector(calculaMetaSelector)

    return (
        <BarraContainer>
            <StyledBarraProgresso $progresso={progressoMeta} />
            <TextoProgresso>{progressoMeta.toFixed(2)}%</TextoProgresso>
        </BarraContainer>
    )
}

export default BarraProgresso
