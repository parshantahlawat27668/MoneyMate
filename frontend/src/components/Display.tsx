import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import type { RootState } from "../store";
import { useEffect, useState } from "react";

const Display = () => {
  const transactions = useSelector((state:RootState)=>state.transaction.transactions);
  const [bal,setBal] = useState<number>();
  const [inc,setInc] = useState<number>();
  const [exp,setExp] = useState<number>();
  useEffect(()=>{
    const { income, expense, balance } = transactions.reduce(
  (acc, curr) => {
    if (curr.type === "income") {
      acc.income += curr.amount;
    } else {
      acc.expense += curr.amount;
    }
    acc.balance = acc.income - acc.expense;
    return acc;
  },
  { income: 0, expense: 0, balance: 0 } // initial object

);
setBal(balance);
setExp(expense);
setInc(income);
  },[transactions]);
  const navigate = useNavigate();
  const handleAddIncome = ()=>{
      const type = "income";
      navigate(`/home/add/${type}`);
  }
  const handleAddExpense = ()=>{
    const type = "expense"; 
    navigate(`/home/add/${type}`);

  }
  return (
    <div className='flex flex-col items-center justify-center m-2 md:m-4'>
      <div className='bg-green-200 w-full flex flex-col px-4 py-4 gap-2 rounded-2xl'>
        <div>
            <h4 className='text-md'>Total Balance</h4>
            <p className='text-2xl font-medium'>&#8377; {bal}</p>
        </div>
        <div className='flex flex-row'>
            <div  className='flex-1'>
                <h5 className='text-md'>Income</h5>
                <p className='font-medium text-lg'>&#8377; {inc}</p>
            </div>
            <div className='flex-1'>
                <h5 className=' text-md'>Expenses</h5>
                <p className='font-medium text-lg'>&#8377; {exp}</p>
            </div>
        </div>
      </div>
      <div className='w-full flex gap-2 mt-3'>
        <button className='flex-1 bg-blue-300 py-1 rounded-lg cursor-pointer font-medium hover:bg-blue-400 hover:text-white' onClick={handleAddIncome}>Add Income</button>
        <button className='flex-1 bg-red-300 py-1 rounded-lg cursor-pointer font-medium hover:bg-red-400 hover:text-white' onClick={handleAddExpense}>Add Expense</button>
      </div>
    </div>
  )
}

export default Display
