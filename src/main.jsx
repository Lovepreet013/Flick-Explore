import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { BrowserRouter, Routes, Route, ScrollRestoration } from 'react-router'

import App from './App.jsx'
import Auth from './Auth.jsx'
import MovieDetail from './MovieDetail.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/auth" element={<Auth />} />
        <Route path='/:id' element={<MovieDetail/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
