import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const CabecalhoPainel = styled.header`
  background: linear-gradient(
    135deg,
    ${variaveis.carbonBlack} 0%,
    ${variaveis.blue} 100%
  );
  color: ${variaveis.porcelain};
  border-radius: 20px;
  padding: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  box-shadow: 0 14px 32px rgba(25, 24, 26, 0.14);
`

export const InfoMarca = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 620px;

  h1 {
    font-size: 28px;
    font-weight: 700;
    line-height: 1.2;
    color: ${variaveis.porcelain};
  }

  p {
    font-size: 14px;
    line-height: 1.55;
    color: ${variaveis.babyBlueIce};
  }
`

export const DestaqueResumo = styled.div`
  background-color: rgba(255, 254, 250, 0.12);
  border: 1px solid rgba(160, 204, 252, 0.35);
  border-radius: 14px;
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  span {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${variaveis.springGreen};
  }

  strong {
    font-size: 22px;
    font-weight: 700;
    color: ${variaveis.porcelain};
  }
`