import React, { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { adicionar } from '../../store/reducers/contatos'
import Botao from '../../components/Botao'
import * as S from './styles'

const FormularioContato = () => {
  const dispatch = useDispatch()

  const [nomeCompleto, setNomeCompleto] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erro, setErro] = useState('')

  const cadastrarContato = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (
      !nomeCompleto.trim() ||
      !email.trim() ||
      !telefone.trim()
    ) {
      setErro('Preencha nome completo, e-mail e telefone para cadastrar.')
      return
    }

    dispatch(
      adicionar({
        nomeCompleto: nomeCompleto.trim(),
        email: email.trim(),
        telefone: telefone.trim()
      })
    )

    setNomeCompleto('')
    setEmail('')
    setTelefone('')
    setErro('')
  }

  return (
    <S.FormularioBox onSubmit={cadastrarContato}>
      <S.TituloFormulario>Novo contato</S.TituloFormulario>

      <S.GradeCampos>
        <S.CampoGrupo>
          <label htmlFor="nome-completo">Nome completo</label>
          <input
            id="nome-completo"
            type="text"
            placeholder="Ex.: Clara Menezes"
            value={nomeCompleto}
            onChange={(e) => setNomeCompleto(e.target.value)}
            required
          />
        </S.CampoGrupo>

        <S.CampoGrupo>
          <label htmlFor="email-contato">E-mail</label>
          <input
            id="email-contato"
            type="email"
            placeholder="Ex.: clara@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </S.CampoGrupo>

        <S.CampoGrupo>
          <label htmlFor="telefone-contato">Telefone</label>
          <input
            id="telefone-contato"
            type="tel"
            placeholder="Ex.: (31) 99999-8888"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
          />
        </S.CampoGrupo>
      </S.GradeCampos>

      <S.RodapeFormulario>
        <S.MensagemAviso>{erro}</S.MensagemAviso>
        <Botao type="submit" variante="primario">
          Adicionar contato
        </Botao>
      </S.RodapeFormulario>
    </S.FormularioBox>
  )
}

export default FormularioContato