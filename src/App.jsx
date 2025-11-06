import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import UserAuthentication from './pages/userAuthentication/userAuthentication'
import userAuthentcate from './routes/userAuthentcate'


const router = createBrowserRouter(
  [
    ...userAuthentcate()
  ]
)
function App() {

  return (
   <RouterProvider router={router} />
  )
}

export default App
