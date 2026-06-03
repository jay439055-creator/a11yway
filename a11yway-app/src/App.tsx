import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardPage } from './pages/DashboardPage'
import { AnalysisPage } from './pages/AnalysisPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/project/:id/analysis" element={<AnalysisPage />} />
        <Route path="/project/:id/precheck" element={<AnalysisPage />} />
        <Route path="/project/:id/modeling" element={<AnalysisPage />} />
        <Route path="/project/:id/create-test" element={<AnalysisPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
