import { useNavigate } from "react-router-dom"
import type { ITransaction } from "../store/TransactionsSlice";

interface TransactionLinkProps{
  transaction:ITransaction;
}

const TransactionLink:React.FC<TransactionLinkProps> = ({transaction}) => {
  const navigate = useNavigate();

   const formattedDate = transaction.date
    ? new Date(transaction.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short", // short = Sep, long = September
        year: "numeric",
      })
    : "";

  const handleClick = ()=>{
    navigate(`/home/${transaction._id}`);
  }

  return (
    <div className={`bg-blue-200 ${transaction.type==="income"?"bg-blue-200":"bg-red-200"} ${transaction.type==="income"?"hover:bg-blue-300":"hover:bg-red-300"} flex flex-row items-center justify-between px-3 py-2 md:px-5 my-1 rounded-lg cursor-pointer`} onClick={handleClick}>
        <div>
        <p className='text-md font-medium'>{transaction.title}</p>
        <p className='text-[11px] font-medium'>{formattedDate}</p>
        </div>
        <p className="font-semibold">&#8377; {transaction.amount}</p>
    </div>
  )
}

export default TransactionLink
