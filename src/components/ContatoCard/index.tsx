import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import Contato from '../../models/Contato'
import { editar, remover } from '../../store/reducers/contatos'
import avatarPadrao from '../../assets/avatar-padrao.png.png'
import Botao from '../Botao'
import * as S from './styles'

type ContatoCardProps = {
  contato: Contato
}

const ContatoCard = ({ contato }: ContatoCardProps) => {
  const dispatch = useDispatch()

  const [estaEditando, setEstaEditando] = useState(false)
  const [nomeCompleto, setNomeCompleto] = useState(contato.nomeCompleto)
  const [email, setEmail] = useState(contato.email)
  const [telefone, setTelefone] = useState(contato.telefone)

  useEffect(() => {
    setNomeCompleto(contato.nomeCompleto)
    setEmail(contato.email)
    setTelefone(contato.telefone)
  }, [contato])

  const cancelarEdicao = () => {
    setEstaEditando(false)
    setNomeCompleto(contato.nomeCompleto)
    setEmail(contato.email)
    setTelefone(contato.telefone)
  }

  const salvarEdicao = () => {
    if (!nomeCompleto.trim() || !email.trim() || !telefone.trim()) {
      return
    }

    dispatch(
      editar({
        id: contato.id,
        nomeCompleto: nomeCompleto.trim(),
        email: email.trim(),
        telefone: telefone.trim()
      })
    )
    setEstaEditando(false)
  }

  const excluirContato = () => {
    dispatch(remover(contato.id))
  }

  return (
    <S.CartaoContato>
      <S.CabecalhoContato>
        <S.AvatarContato src={avatarPadrao} alt={nomeCompleto} />
        <div>
          {estaEditando ? (
            <S.CampoEditavel
              type="text"
              aria-label="Nome completo"
              value={nomeCompleto}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setNomeCompleto(e.target.value)
              }
            />
          ) : (
            <S.NomeContato>{contato.nomeCompleto}</S.NomeContato>
          )}
          <S.EtiquetaContato>
            {estaEditando ? 'Editando contato' : 'Contato salvo'}
          </S.EtiquetaContato>
        </div>
      </S.CabecalhoContato>

      <S.ListaDadosContato>
        <p>
          <strong>E-mail</strong>
          {estaEditando ? (
            <S.CampoEditavel
              type="email"
              aria-label="E-mail"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
            />
          ) : (
            <span>{contato.email}</span>
          )}
        </p>

        <p>
          <strong>Telefone</strong>
          {estaEditando ? (
            <S.CampoEditavel
              type="tel"
              aria-label="Telefone"
              value={telefone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setTelefone(e.target.value)
              }
            />
          ) : (
            <span>{contato.telefone}</span>
          )}
        </p>
      </S.ListaDadosContato>

      <S.BarraAcoes>
        {estaEditando ? (
          <>
            <S.BotaoSalvarEdicao type="button" onClick={salvarEdicao}>
              Salvar
            </S.BotaoSalvarEdicao>
            <Botao type="button" onClick={cancelarEdicao}>
              Cancelar
            </Botao>
          </>
        ) : (
          <>
            <Botao type="button" onClick={() => setEstaEditando(true)}>
              Editar
            </Botao>
            <S.BotaoRemover type="button" onClick={excluirContato}>
              Remover
            </S.BotaoRemover>
          </>
        )}
      </S.BarraAcoes>
    </S.CartaoContato>
  )
}

export default ContatoCard