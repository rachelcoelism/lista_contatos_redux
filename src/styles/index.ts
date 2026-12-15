import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'

export const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: ${variaveis.fontePrincipal};
  }

  body {
    background-color: ${variaveis.fundoPagina};
    color: ${variaveis.textoPrincipal};
    min-height: 100vh;
    padding: 32px 16px;
  }
`

export const Container = styled.div`
  max-width: 1040px;
  width: 100%;
  margin: 0 auto;
`

export const Botao = styled.button`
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

export const BotaoSalvar = styled(Botao)`
  background-color: ${variaveis.corPrimaria};
  border-color: ${variaveis.corPrimaria};
  color: ${variaveis.porcelain};

  &:hover {
    background-color: ${variaveis.carbonBlack};
    border-color: ${variaveis.carbonBlack};
    color: ${variaveis.porcelain};
  }
`