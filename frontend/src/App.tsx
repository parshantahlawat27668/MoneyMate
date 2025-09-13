import { useEffect } from 'react'

import './App.css'

import {  Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import ProtectedRoute from './routes/ProtectedRoute';
import Dashboard from './pages/user/Dashboard';
import PublicRoute from './routes/PublicRoute';
import RedirectIfLogged from './routes/RedirectIfLogged';
import { setUser } from './store/userSlice';
import { useDispatch } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import CreateTransaction from './components/CreateTransaction';
import Display from './components/Display';
import Transactions from './components/Transactions';
import TransactionDetails from './components/TransactionDetails';
import Header from './components/Header';
import EditTransaction from './components/EditTransaction';

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(()=>{
    const fetchUser = ()=>{
      axios.get(`${import.meta.env.VITE_API_BASE_URL}/auth/get/user`,{withCredentials:true})
      .then((response)=>{
        dispatch(setUser(response.data.data.user));
      })
      .catch((error)=>{
        console.log(error)
        navigate("/auth/signin");
      })
    }
    fetchUser();
  },[]);

  return (
    <>
      <Toaster/>
<Routes>
  <Route path='/' element={<RedirectIfLogged/>}/>

  <Route path='auth/signin' element={<PublicRoute><Login /></PublicRoute>} />
  <Route path='auth/signup' element={<PublicRoute><Register /></PublicRoute>} />
  
  <Route path='/home' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}>
  <Route index element={<><Display/><Transactions/></>}></Route>
  <Route path = 'add/:type' element={<CreateTransaction/>}></Route>
  <Route path=':transactionId' element={<TransactionDetails/>}/>
  <Route path='edit/:transactionId' element={<EditTransaction/>}/>
  </Route>

  <Route path='*' element={<Navigate to='/auth/signin' replace />} />
</Routes>

      </>
  )
}

export default App
