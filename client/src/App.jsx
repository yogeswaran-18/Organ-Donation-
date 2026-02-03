import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import './index.css'

import RecipientGuide from './pages/guides/RecipientGuide'
import TransplantGuide from './pages/guides/TransplantGuide'
import PledgeDonation from './pages/PledgeDonation'
import Directory from './pages/Directory'
import AvailableOrgans from './pages/AvailableOrgans'
import AddHospital from './pages/AddHospital'
import EditHospital from './pages/EditHospital'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'


function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/pledge" element={<PledgeDonation />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/add-hospital" element={<AddHospital />} />
              <Route path="/edit-hospital/:id" element={<EditHospital />} />
              <Route path="/available-organs" element={<AvailableOrgans />} />

              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />

              <Route path="/guides/recipient" element={<RecipientGuide />} />
              <Route path="/guides/transplant" element={<TransplantGuide />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
