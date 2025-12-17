import { useSelector } from 'react-redux'
import { Usuario } from './styled'
import type { RootState } from '@/redux/store'

const SaudacaoUsuario = () => {
    const nomeUsuario = useSelector((state: RootState) => state.usuario.nome)
 
    return (
        <Usuario>
            <h1>Olá, {nomeUsuario}</h1>
            <p>Veja como estão suas finanças hoje.</p>
        </Usuario>
    )
}

export default SaudacaoUsuario
