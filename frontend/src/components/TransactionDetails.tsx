import { MdArrowBackIos } from "react-icons/md"
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdModeEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectTransactionById } from "../store/selector";
import { useState } from "react";
import axios from "axios";
import { setTransactions } from "../store/TransactionsSlice";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";
const TransactionDetails = () => {
    const dispatch = useDispatch();
    const [showOptions, setShowOptions] = useState<boolean>(false);
    const { transactionId } = useParams<string>();
    const transaction = useSelector(selectTransactionById(transactionId as string));
    const navigate = useNavigate();

       const formattedDate = transaction?.date
    ? new Date(transaction?.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short", // short = Sep, long = September
        year: "numeric",
      })
    : "";

    const handleBack = () => {
        navigate("/home");
    }

    const handleClickMenu = ()=>{
        setShowOptions(prev=>!prev);
    }

    const handleDelete = ()=>{
        axios.delete(`${import.meta.env.VITE_API_BASE_URL}/transaction/${transaction?._id}`,{withCredentials:true})
        .then((response)=>{
            toast.success(response.data.message);
            dispatch(setTransactions(response.data.data.transactions));
            navigate("/home");
        })
        .catch((error)=>{
            toast.error(error.response.data.message);
        })
    }

    const handleEdit = ()=>{
        navigate(`/home/edit/${transaction?._id}`);
    }
    return (
        <div className="flex-1 flex flex-col items-center">
            <div className={`relative  flex flex-row items-center mt-5 w-full  py-1 mb-3 ${transaction?.type==="income"?"bg-blue-300":"bg-red-300"}`}>
                <MdArrowBackIos className="size-7  absolute left-0 cursor-pointer p-1 ml-5" onClick={handleBack} />
                <h2 className="flex-1 text-lg font-medium text-center">Transaction Details</h2>
                {
                    showOptions?
                    <IoClose className="size-8 p-1 mr-2 cursor-pointer" onClick={handleClickMenu}/>:
                    <BsThreeDotsVertical className="size-8 p-1 mr-2 cursor-pointer" onClick={handleClickMenu}/>

                }

                {
                    showOptions?<div className="absolute right-0 rounded-xs top-10 w-40 ">
                        <div className="flex items-center px-3 py-3 gap-2 cursor-pointer text-xs font-medium  bg-blue-200 hover:bg-blue-300" onClick={handleEdit}>
                            <MdModeEdit size={15} /> Edit
                        </div>

                        <div className="font-medium text-xs flex items-center px-3 py-3 gap-2 cursor-pointer bg-blue-200 hover:bg-blue-300" onClick={handleDelete}>
                            <MdDelete /> Delete
                        </div>
                    </div>:""
                }

            </div>

            <div className="w-full flex flex-col items-center">
                <p className="text-md">Income</p>
                <p className="text-2xl font-bold text-green-600">&#8377; {transaction?.amount}</p>

                <div className="w-full px-6 py-8 text-lg">
                    Transaction Details
                    <div className="flex items-center justify-between my-2">
                        <p className="">From</p>
                        <p className="">{transaction?.title}</p>
                    </div>

                    <div className="flex items-center justify-between my-2">
                        <p>date</p>
                        <p>{formattedDate}</p>
                    </div>

                    <div className="flex items-center justify-between my-2">
                        <p>Amount</p>
                        <p>&#8377; {transaction?.amount}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TransactionDetails
