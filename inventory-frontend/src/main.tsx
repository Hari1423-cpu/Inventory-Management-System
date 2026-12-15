import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import  Frontend  from "./Frontend";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Frontend/>
  </StrictMode>,
)
