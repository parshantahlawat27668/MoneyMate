import type {RootState} from "./index"
import type { ITransaction } from "./TransactionsSlice"


export const selectTransactionById = (transactionId:string) => (state:RootState): ITransaction | undefined =>{
    return state.transaction.transactions.find(tx => tx._id === transactionId);
};