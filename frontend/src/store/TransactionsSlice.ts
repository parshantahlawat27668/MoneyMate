import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ITransaction{
    _id:string;
    user:string;
    title:string;
    type:"income" | "expense";
    category:string;
    amount:number;
    date:string;
    note?:string;
}

interface TransactionSlice{
    transactions:ITransaction[];
}

const initialState:TransactionSlice = {
    transactions:[]
}

const transactionsSlice = createSlice(
    {
        name:"Transaction",
        initialState:initialState,
        reducers:{
            setTransactions:(state, action)=>{
              state.transactions = action.payload;
            }
        }
    }
);

export const {setTransactions} = transactionsSlice.actions;
export default transactionsSlice.reducer;