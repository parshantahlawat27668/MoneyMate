
import axios from "axios";
import { useRef, useState } from "react";
import { MdArrowBackIos } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { setTransactions } from "../store/TransactionsSlice";
import { useDispatch } from "react-redux";
import { ImSpinner9 } from "react-icons/im";
import toast from "react-hot-toast";
const CreateTransaction = () => {

    const { type } = useParams<{ type: "income" | "expense" }>();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState<boolean>(false);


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

    const nameRef = useRef<HTMLInputElement>(null);
    const amountRef = useRef<HTMLInputElement>(null);
    const noteRef = useRef<HTMLTextAreaElement>(null);
    const [category, setCategory] = useState("");
    const options = type === "income" ? incomeOptions : expenseOptions;

    const today = new Date().toISOString().split("T")[0];
    const [date, setDate] = useState(today);


    const handleBack = () => {
        navigate("/home");
    }

    const handleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setLoading(true);
        const transactionData = {
            title: nameRef.current?.value,
            amount: amountRef.current?.value,
            date: date,
            type: type,
            category: category,
            note: noteRef.current?.value
        }

        axios.post(`${import.meta.env.VITE_API_BASE_URL}/transaction`,
            transactionData,
            { withCredentials: true }
        )
            .then((response) => {
                toast.success(response.data.message);
                dispatch(setTransactions(response.data.data.transactions));
                navigate("/home");
                setLoading(false);
            })
            .catch((error) => {
                toast.error(error.response.data.message);
                setLoading(false);

            })
    }
    return (
        <div className='flex-1'>
            <div className={`relative  flex flex-row items-center mt-5 bg-green-300 py-1 ${type === "income" ? "bg-blue-300" : "bg-red-300"}`}>
                <MdArrowBackIos className="size-7  absolute left-0 cursor-pointer p-1 ml-6" onClick={handleBack} />
                <h2 className="flex-1 text-lg font-medium text-center">Add {type}</h2>
            </div>

            <form className='mx-6 flex flex-col gap-3 justify-center mt-10 text-center '>
                <div className='relative '>
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Name</label>
                    <input required type='text' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' ref={nameRef}></input>
                </div>

                <div className='relative '>
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Amount</label>
                    <input required type='number' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' ref={amountRef}></input>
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
                    <input required type='date' className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' value={date} onChange={(e) => setDate(e.target.value)}  ></input>
                </div>

                <div className="relative">
                    <label className='absolute text-[12px] bg-white m-0 p-0 px-[7px] top-[-10px] left-[7px]'>Note (Optional)</label>
                    <textarea className='border-[2px] border-[#00000035] rounded-md outline-none py-2 px-2 w-full text-xs' rows={5} ref={noteRef}></textarea>
                </div>

                <button className='bg-blue-400 hover:bg-blue-500 hover:text-white py-[6px] rounded-md  font-bold cursor-pointer' type="submit" onClick={(e) => handleSave(e)}>
                    {
                        loading ?
                            <ImSpinner9 size={20} className='mx-auto animate-spin' /> :
                            "Save"
                    }

                </button>


            </form>
        </div>
    )
}

export default CreateTransaction
