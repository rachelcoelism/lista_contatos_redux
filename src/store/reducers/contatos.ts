import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'

type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: [
    {
      id: 1,
      nomeCompleto: 'Marina Andrade',
      email: 'marina.andrade@exemplo.com',
      telefone: '(31) 99811-2233'
    },
    {
      id: 2,
      nomeCompleto: 'Lucas Henrique',
      email: 'lucas.henrique@exemplo.com',
      telefone: '(11) 98765-4321'
    }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
      const jaExiste = state.itens.some(
        (contato) =>
          contato.email.toLowerCase() === action.payload.email.toLowerCase()
      )

      if (jaExiste) {
        return
      }

      const ultimoContato = state.itens[state.itens.length - 1]
      const novoId = ultimoContato ? ultimoContato.id + 1 : 1

      const novoContato: Contato = {
        id: novoId,
        nomeCompleto: action.payload.nomeCompleto,
        email: action.payload.email,
        telefone: action.payload.telefone
      }

      state.itens.push(novoContato)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indice = state.itens.findIndex(
        (contato) => contato.id === action.payload.id
      )

      if (indice >= 0) {
        state.itens[indice] = action.payload
      }
    },
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(
        (contato) => contato.id !== action.payload
      )
    }
  }
})

export const { adicionar, editar, remover } = contatosSlice.actions
export default contatosSlice.reducer