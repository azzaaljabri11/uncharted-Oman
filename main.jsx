import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import unchartedOmanStore from "./store/unchartedOmanStore.jsx"
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={unchartedOmanStore}>
      <App />
    </Provider>
  </StrictMode>,
)
