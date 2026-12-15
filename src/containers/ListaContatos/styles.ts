import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const SecaoLista = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const TopoLista = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`

export const InfoContador = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  h2 {
    font-size: 20px;
    font-weight: 700;
    color: ${variaveis.textoPrincipal};
  }

  span {
    font-size: 12px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 999px;
    background-color: ${variaveis.bananaCream};
    color: ${variaveis.carbonBlack};
  }
`

export const CampoBusca = styled.input`
  min-width: 260px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid ${variaveis.bordaSuave};
  background-color: ${variaveis.fundoSuperficie};
  color: ${variaveis.textoPrincipal};
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: ${variaveis.blue};
  }

  @media (max-width: 600px) {
    width: 100%;
    min-width: 0;
  }
`

export const GradeContatos = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const EstadoVazio = styled.div`
  background-color: ${variaveis.fundoSuperficie};
  border: 1px dashed ${variaveis.bordaSuave};
  border-radius: 16px;
  padding: 40px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  img {
    width: 120px;
    height: 120px;
    object-fit: contain;
  }

  h3 {
    font-size: 17px;
    font-weight: 700;
    color: ${variaveis.textoPrincipal};
  }

  p {
    font-size: 14px;
    color: ${variaveis.textoSecundario};
    max-width: 420px;
  }
`