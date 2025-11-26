import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import DashBoard from './pages/Dashboard'
import Tasks from './pages/tasks'
import CreateTask from './pages/CreateTask'
import TaskDetails from './pages/TaskDetails'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './pages/MainLayout'
import ValueContextProvider from './providers/ValueContextProvider'
import ThemeProvider from './providers/ThemeContextProvider'

function App() {

 const value = 5;
  return (
   
    <>
    <ThemeProvider>
    <ValueContextProvider>
        <Routes>
            <Route element={<MainLayout/>}>
                <Route path='/' element={<DashBoard />}></Route>
                <Route path="/tasks" element={<Tasks/>}></Route>
                
                    <Route path="/tasks/new" element={<CreateTask/>}></Route>

                    <Route path="/tasks/:id" element={<TaskDetails/>}></Route>
                
                

                <Route path="*" element={<h2>404-ERROR</h2>}></Route>
            </Route>
      </Routes>
    </ValueContextProvider>
    </ThemeProvider>
    
      
    

      


     
    </>
  )
}

export default App
