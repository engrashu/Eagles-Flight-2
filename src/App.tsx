import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LenisProvider } from './hooks/useLenis'
import PageLayout from './components/PageLayout'
import HomePage from './pages/HomePage'
import FlightsPage from './pages/FlightsPage'
import HotelsPage from './pages/HotelsPage'
import VisaPage from './pages/VisaPage'
import DealsPage from './pages/DealsPage'
import DashboardPage from './pages/DashboardPage'
import AdminPage from './pages/AdminPage'

function App() {
  return (
    <AuthProvider>
      <LenisProvider>
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/flights" element={<FlightsPage />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/visa" element={<VisaPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/deals/:category" element={<DealsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </LenisProvider>
    </AuthProvider>
  )
}

export default App
