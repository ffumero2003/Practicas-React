import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DataContext from './context/dataContext.jsx'

const data = {
  valor1: "prueba",
  valor2: "Context",
  valor3: [
    "valor", "valorDos", "valorTres"
  ]
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataContext.Provider value={data}>
      <App />
    </DataContext.Provider >
  </StrictMode>,
)
