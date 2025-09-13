
import axios from "axios";
import { useEffect, useState } from "react";
import { MdArrowBackIos } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { setTransactions } from "../store/TransactionsSlice";
import { useDispatch, useSelector } from "react-redux";
import { selectTransactionById } from "../store/selector";
import toast from "react-hot-toast";
const EditTransaction = () => {
        const { transactionId } = useParams<string>();
    const transaction = useSelector(selectTransactionById(transactionId as string));

    const { type } = useParams<{ type: "income" | "expense" }>();
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const incomeOptions = [
        "Salary",
        "Bonus",
        "Freelance",
        "Business Income",
        "Interest Income",
        "Dividends",
        "Investments Return",
        "Rental Income",
        "Pension",
        "Stipend",
        "Gift Received",
        "Other"];
    const expenseOptions = [
        "Food & Dining",
        "Groceries",
        "Transport",
        "Fuel",
        "Shopping",
        "Clothing",
        "Entertainment",
        "Movies/Subscriptions",
        "Travel",
        "Health & Medical",
        "Insurance",
        "Education",
        "Bills & Utilities",
        "Rent",
        "Loan EMI",
        "Charity/Donations",
        "Personal Care",
        "Household Items",
        "Electronics & Gadgets",
        "Other"
    ];

    const [title,setTitle] = useState("");
    const [amount, setAmount] = useState<number>(0);
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [category, setCategory] = useState("");
    const [note, setNote] = useState("");
    const options = type === "income" ? incomeOptions : expenseOptions;

    useEffect(()=>{
        setTitle(transaction?.title as string);
        setAmount(transaction?.amount as number);
        setCategory(transaction?.category as string);
        setNote(transaction?.note as string);
        setDate(transaction?.date.split("T")[0] || "");
    },[]);



    
    const handleBack = () => {
        navigate("/home");
    }

    const handleSave = (e:React.MouseEvent<HTMLButtonElement>)=>{
        e.preventDefault();
        const transactionData = { 
            title:title,
            amount:amount,
            date:date,
            type:transaction?.type,
            category:category,
            note:note
        }

        axios.put(`${import.meta.env.VITE_API_BASE_URL}/transaction/${transaction?._id}`,
            transactionData,
            {withCredentials:true}
        )
        .then((response)=>{
            toast.success(response.data.message);
            dispatch(setTransactions(response.data.data.transactions));
            navigate("/home");
        })
        .catch((error)=>{
            toast.error(error.response.data.message);
        })
    }
    return (
        <div className='flex-1'>
            <div className="relative mx-6 flex flex-row items-center mt-5 bg-green-300 py-1">
                <MdArrowBackIos className="size-7  absolute left-0 cursor-pointer p-1" onClick={handleBack} />
                <h2 className="flex-1 text-lg font-medium text-center">Edit Transaction</h2>
            </div>

            <form className='mx-6 flex flex-col gap-3 justify-center mt-10 text-center '>
                <div className='relative '>
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Name</label>
                    <input required type='text' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' value={title} onChange={(e)=>setTitle(e.target.value)}></input>
                </div>

                <div className='relative '>
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Amount</label>
                    <input required type='number' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' value={amount} onChange={(e)=>setAmount(Number(e.target.value))}></input>
                </div>
                <div className='relative '>
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Category</label>
                    <input required type='text' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' list="category-options" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Select or type..." />
                    <datalist id="category-options">
                        {options.map((opt) => (
                            <option key={opt} value={opt} />
                        ))}
                    </datalist>
                </div>

                <div className='relative '>
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Date</label>
                    <input required type='date' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' value={date} onChange={(e) => setDate(e.target.value)} ></input>
                </div>

                <div className="relative">
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Note (Optional)</label>
                    <textarea className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' rows={5} value={note} onChange={(e)=>setNote(e.target.value)}></textarea>
                </div>

                <button className='bg-blue-700 p-1 rounded-md text-white font-bold cursor-pointer' type="submit" onClick={(e)=>handleSave(e)}>Save</button>


            </form>
        </div>
    )
}

export default EditTransaction;
