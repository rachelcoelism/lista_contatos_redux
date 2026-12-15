import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const BotaoBase = styled.button`
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid ${variaveis.bordaSuave};
  background-color: ${variaveis.fundoSuperficie};
  color: ${variaveis.textoPrincipal};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;

  &:hover {
    border-color: ${variaveis.corPrimaria};
    color: ${variaveis.corPrimaria};
  }
`