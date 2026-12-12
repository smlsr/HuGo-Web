import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PlatformStatusProvider } from './context/PlatformStatusContext'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { OverviewPage } from './pages/OverviewPage'
import { FeaturesHubPage } from './pages/FeaturesHubPage'
import { FeatureDetailPage } from './pages/FeatureDetailPage'
import { TechnicalIntegrationsPage } from './pages/TechnicalIntegrationsPage'
import { DigitalIntegrationsPage } from './pages/DigitalIntegrationsPage'
import { PluginsSkillsPage } from './pages/PluginsSkillsPage'
import { HowToPage } from './pages/HowToPage'
import { InstallVersionsPage } from './pages/InstallVersionsPage'
import { HealthPage } from './pages/HealthPage'
import { SignupPage } from './pages/SignupPage'

export function App() {
  return (
    <PlatformStatusProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/features" element={<FeaturesHubPage />} />
            <Route path="/features/:group" element={<FeatureDetailPage />} />
            <Route path="/integrations/technical" element={<TechnicalIntegrationsPage />} />
            <Route path="/integrations/digital" element={<DigitalIntegrationsPage />} />
            <Route path="/plugins" element={<PluginsSkillsPage />} />
            <Route path="/how-to" element={<HowToPage />} />
            <Route path="/install" element={<InstallVersionsPage />} />
            <Route path="/downloads" element={<Navigate to="/install" replace />} />
            <Route path="/updates" element={<Navigate to="/install" replace />} />
            <Route path="/health" element={<HealthPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </PlatformStatusProvider>
  )
}

export default App
