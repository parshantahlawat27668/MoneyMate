import { RiMoneyRupeeCircleFill } from 'react-icons/ri'
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { setUser } from '../store/userSlice';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout = ()=>{
    axios.patch(`${import.meta.env.VITE_API_BASE_URL}/auth/logout`,{},{withCredentials:true})
    .then((response)=>{
      toast.success(response.data.message);
      dispatch(setUser(null));
    })
    .catch((error)=>{
       toast.error(error.response.data.message);
    });
  }
  const goToHome = ()=>{
    navigate("/home");
  }
  return (
    <header className='flex flex-row items-center justify-between'>
        <h1 className='flex items-center text-xl md:text-2xl font-bold p-4 gap-1 cursor-pointer' onClick={goToHome}>
        <RiMoneyRupeeCircleFill color='#155dfc' className='size-7 md:size-8'/>
        MoneyMate
        </h1>

        <p className='mr-5 text-blue-500 underline text-xl cursor-pointer p-1' onClick={handleLogout}>Logout</p>
    </header>
  )
}

export default Header
