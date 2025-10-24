import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import ProjectDiscovery from './pages/ProjectDiscovery'
import ProjectDetail from './pages/ProjectDetail'
import Portfolio from './pages/Portfolio'
import Messaging from './pages/Messaging'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/discovery" element={<ProjectDiscovery />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/messaging" element={<Messaging />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App