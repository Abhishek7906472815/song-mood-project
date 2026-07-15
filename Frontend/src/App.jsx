import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Register from './Components/Register.jsx'
import Login from './Components/Login.jsx'
import Admin from './Components/Admin.jsx'
import FacialExpression from './Components/FacialExpression.jsx'
import './App.css'

function isLoggedIn() {
  return !!localStorage.getItem('token')
}

function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <FacialExpression />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
