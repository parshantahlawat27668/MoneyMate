import TransactionLink from './TransactionLink'
import { useSelector } from 'react-redux'
import type { RootState } from '../store';

const Transactions = () => {
  const transactions = useSelector((state:RootState)=>state.transaction.transactions);
  return (
    <>
    <h4 className='mx-4 text-lg'>Transactions  </h4>
        <div className='flex-1 overflow-auto m-2 md:m-4 p-1'>
          {
            transactions.map((transaction)=>(<TransactionLink transaction={transaction}/>))
          }
        </div>
        </>
  )
}

export default Transactions
