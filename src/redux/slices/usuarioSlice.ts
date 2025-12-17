import { createSlice } from '@reduxjs/toolkit'
import type { Usuario } from '@/types/Usuario'

const initialState: Usuario = {
    nome: '',
    renda: '',
    objetivoFinanceiro: '',
}

const usuarioSlice = createSlice({
    name: 'usuario',
    initialState,
    reducers: {},
})

export default usuarioSlice.reducer
