import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import ContatoCard from '../../components/ContatoCard'
import emptyContactsImg from '../../assets/empty-contacts.png'
import * as S from './styles'

const ListaContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const [termoBusca, setTermoBusca] = useState('')

  const contatosFiltrados = itens.filter((contato) => {
    const termo = termoBusca.trim().toLowerCase()
    if (!termo) return true

    return (
      contato.nomeCompleto.toLowerCase().includes(termo) ||
      contato.email.toLowerCase().includes(termo) ||
      contato.telefone.toLowerCase().includes(termo)
    )
  })

  return (
    <S.SecaoLista>
      <S.TopoLista>
        <S.InfoContador>
          <h2>Contatos</h2>
          <span>
            {contatosFiltrados.length}{' '}
            {contatosFiltrados.length === 1 ? 'contato' : 'contatos'}
          </span>
        </S.InfoContador>

        <S.CampoBusca
          type="search"
          placeholder="Buscar por nome, e-mail ou telefone..."
          value={termoBusca}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTermoBusca(e.target.value)
          }
        />
      </S.TopoLista>

      {contatosFiltrados.length > 0 ? (
        <S.GradeContatos>
          {contatosFiltrados.map((contato) => (
            <ContatoCard key={contato.id} contato={contato} />
          ))}
        </S.GradeContatos>
      ) : (
        <S.EstadoVazio>
          <img src={emptyContactsImg} alt="Nenhum contato encontrado" />
          <h3>Nenhum contato encontrado</h3>
          <p>
            Cadastre um novo contato no formulário acima ou limpe o campo de
            busca para visualizar sua lista.
          </p>
        </S.EstadoVazio>
      )}
    </S.SecaoLista>
  )
}

export default ListaContatos