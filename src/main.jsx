import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from './App.jsx'
import Trips from './Trips.jsx'    // Vores gamle kode
import Guides from './Guides.jsx'  // Den nye admin side
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Hoved-ruten (Parent Route) er App. Den styrer menuen */}
        <Route path="/" element={<App />}>
          
          {/* Når man er på forsiden "/" */}
          <Route index element={<h2>Velkommen til Trip App!</h2>} />
          
          {/* Når man går til "/trips" */}
          <Route path="trips" element={<Trips />} />
          
          {/* Når man går til "/guides" */}
          <Route path="guides" element={<Guides />} />
          
          {/* Vi mangler Trip Details, den tager vi senere */}
          
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)