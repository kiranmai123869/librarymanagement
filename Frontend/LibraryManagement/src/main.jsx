import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home.jsx'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import ManageBooks from './components/ManageBooks.jsx'
import AdminUsers from './components/AdminUsers.jsx'
import AdminTransactions from './components/AdminTransactions.jsx'
import LibrarianTransactions from './components/LibrarianTransactions.jsx'
import LibrarianDashboard from './components/LibrarianDashboard.jsx'




const customer = () => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='l' element ={<Login/>}/>
          <Route path='s' element={<Signup/>}/>
          <Route path='/a' element={<AdminDashboard/>}/>
          <Route path='/books' element={<ManageBooks/>}/>
          <Route path='/users' element={<AdminUsers/>}/>
          <Route path='/transactions' element={<AdminTransactions/>}/>
          <Route path='/lib' element={<LibrarianTransactions/>}/>
          <Route path='/librarian' element={<LibrarianDashboard/>}/>
         

         
        </Routes>
      </BrowserRouter>
    </StrictMode>
  )
}

customer()