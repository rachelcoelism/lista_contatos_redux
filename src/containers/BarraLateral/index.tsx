import React from 'react'
import { useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import * as S from './styles'

const BarraLateral = () => {
  const totalContatos = useSelector(
    (state: RootReducer) => state.contatos.itens.length
  )

  return (
    <S.CabecalhoPainel>
      <S.InfoMarca>
        <h1>Lista de Contatos</h1>
        <p>
          Gerencie seus contatos com nome completo, e-mail e telefone —
          adicione, edite ou remova itens em tempo real com Redux e Styled
          Components.
        </p>
      </S.InfoMarca>

      <S.DestaqueResumo>
        <span>Total cadastrado</span>
        <strong>
          {totalContatos} {totalContatos === 1 ? 'contato' : 'contatos'}
        </strong>
      </S.DestaqueResumo>
    </S.CabecalhoPainel>
  )
}

export default BarraLateral