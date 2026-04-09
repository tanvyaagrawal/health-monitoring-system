import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Dashboard from './components/Dashboard/Dashboard'
import LoginScreen from './components/LoginScreen/LoginScreen'
import RegisterScreen from './components/RegisterScreen/RegisterScreen'

function App() {
    const router = createBrowserRouter([
      {
        path:'/',
        element:<Dashboard/>
      },
      {
        path:'/login',
        element:<LoginScreen/>
      },{
        path:'/register',
        element:<RegisterScreen/>
      }
    ])

  return (
    <>
      <RouterProvider router = {router}/>
    </>
  )
}

export default App
