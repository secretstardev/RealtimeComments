import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import ServiceDescription from './pages/ServiceDescription'
import Policy from './pages/Policy'
import TermsAndConditions from './pages/TermsAndConditions'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="font-semibold">Realtime Comments</Link>
          <div className="flex items-center gap-4">
            <NavLink to="/" end className={({ isActive }) => `hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-gray-700'}`}>Service</NavLink>
            <NavLink to="/policy" className={({ isActive }) => `hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-gray-700'}`}>Policy</NavLink>
            <NavLink to="/terms" className={({ isActive }) => `hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-gray-700'}`}>Terms</NavLink>
          </div>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<ServiceDescription />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="*" element={<ServiceDescription />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
