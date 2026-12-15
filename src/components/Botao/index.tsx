import React from 'react'
import { Botao as BotaoEstilizado, BotaoSalvar } from '../../styles'

type BotaoProps = {
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variante?: 'padrao' | 'primario'
}

const Botao = ({
  children,
  onClick,
  type = 'button',
  variante = 'padrao'
}: BotaoProps) => {
  if (variante === 'primario') {
    return (
      <BotaoSalvar type={type} onClick={onClick}>
        {children}
      </BotaoSalvar>
    )
  }

  return (
    <BotaoEstilizado type={type} onClick={onClick}>
      {children}
    </BotaoEstilizado>
  )
}

export default Botao