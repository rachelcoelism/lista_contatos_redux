import React from 'react'
import { Provider } from 'react-redux'
import store from './store'
import { Container, EstiloGlobal } from './styles'
import BarraLateral from './containers/BarraLateral'
import FormularioContato from './containers/FormularioContato'
import ListaContatos from './containers/ListaContatos'

function App() {
  return (
    <Provider store={store}>
      <EstiloGlobal />
      <Container>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}
        >
          <BarraLateral />
          <FormularioContato />
          <ListaContatos />
        </div>
      </Container>
    </Provider>
  )
}

export default App