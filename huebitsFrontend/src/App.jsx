import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AuthComponent from './Auth/AuthComponent'
import { ToastContainer } from 'react-toastify'
import CurrentPageCombine from './CurrentPage/CurrentPageCombine'
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useNavigation } from 'react-router-dom'
import TopBar from './topbar'
import DashboardLayout from './DashboardLayout'
import History from './pages/History'
import Analytics from './pages/Analytics'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <BrowserRouter>
        <Routes >
          <Route path="/login" element={<AuthComponent />} />
          <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<CurrentPageCombine/>} />
          <Route path="/history" element={<History/>}/>
          <Route path="/anylatics" element={<Analytics/>}/>
          </Route>
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App