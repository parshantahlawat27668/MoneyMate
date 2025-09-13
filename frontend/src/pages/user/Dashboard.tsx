import { Outlet } from "react-router-dom"
import Header from "../../components/Header"
import { useEffect } from "react"
import axios from "axios";
import { useDispatch } from "react-redux";
import { setTransactions } from "../../store/TransactionsSlice";


const Dashboard = () => {
  const dispatch = useDispatch();
  useEffect(()=>{
    const fetchTransactions = async ()=>{
      axios.get(`${import.meta.env.VITE_API_BASE_URL}/transaction`,{withCredentials:true})
      .then((response)=>{
        dispatch(setTransactions(response.data.data.transactions));
      })
      .catch((error)=>{
        console.log(error);
      })
    }
    fetchTransactions();
  },[]);
  return (
    <div className='w-screen h-screen overflow-hidden  flex flex-col'>
      <Header/>
      <Outlet/>
    </div>
  )
}

export default Dashboard
