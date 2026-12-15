import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const CartaoContato = styled.article`
  background-color: ${variaveis.fundoSuperficie};
  border: 1px solid ${variaveis.bordaSuave};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  box-shadow: 0 8px 24px rgba(25, 24, 26, 0.05);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${variaveis.babyBlueIce};
    box-shadow: 0 12px 28px rgba(1, 23, 233, 0.08);
  }
`

export const CabecalhoContato = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`

export const AvatarContato = styled.img`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${variaveis.babyBlueIce};
  background-color: ${variaveis.fundoCartaoSuave};
`

export const NomeContato = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: ${variaveis.textoPrincipal};
  margin-bottom: 2px;
`

export const EtiquetaContato = styled.span`
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: rgba(160, 204, 252, 0.28);
  color: ${variaveis.blue};
`

export const CampoEditavel = styled.input`
  width: 100%;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid ${variaveis.bordaSuave};
  background-color: ${variaveis.fundoCartaoSuave};
  color: ${variaveis.textoPrincipal};
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: ${variaveis.blue};
  }
`

export const ListaDadosContato = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: ${variaveis.textoSecundario};

  p {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  strong {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${variaveis.textoPrincipal};
  }
`

export const BarraAcoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid ${variaveis.bordaSuave};
`

export const BotaoRemover = styled.button`
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 45, 74, 0.35);
  background-color: rgba(251, 45, 74, 0.1);
  color: ${variaveis.hotFuchsia};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: ${variaveis.hotFuchsia};
    color: ${variaveis.porcelain};
  }
`

export const BotaoSalvarEdicao = styled.button`
  padding: 9px 14px;
  border-radius: 10px;
  border: none;
  background-color: ${variaveis.springGreen};
  color: ${variaveis.carbonBlack};
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.2s ease;

  &:hover {
    filter: brightness(0.95);
  }
`