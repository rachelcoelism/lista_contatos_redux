import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const FormularioBox = styled.form`
  background-color: ${variaveis.fundoSuperficie};
  border: 1px solid ${variaveis.bordaSuave};
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(25, 24, 26, 0.05);
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const TituloFormulario = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${variaveis.textoPrincipal};
`

export const GradeCampos = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const CampoGrupo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 12px;
    font-weight: 600;
    color: ${variaveis.textoSecundario};
  }

  input {
    width: 100%;
    padding: 11px 14px;
    border-radius: 10px;
    border: 1px solid ${variaveis.bordaSuave};
    background-color: ${variaveis.fundoCartaoSuave};
    color: ${variaveis.textoPrincipal};
    font-size: 14px;

    &:focus {
      outline: none;
      border-color: ${variaveis.blue};
    }
  }
`

export const RodapeFormulario = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`

export const MensagemAviso = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: ${variaveis.hotFuchsia};
`