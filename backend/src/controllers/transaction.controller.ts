import Transaction from "../models/transaction.model";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";
import { Response, Request } from "express"


const createTransaction = asyncHandler(
    async (req: Request, res: Response): Promise<Response> => {
        const { title, amount, date, type, category, note }: { title: string; amount: number; date?: string; type: "income" | "expense"; category: string; note?: string } = req.body;

        const user = req.user;

        if (!title || !amount || !date || !type || !category) {
            throw new ApiError(400, "Please provide all required fields.");
        }

        if (amount <= 0) throw new ApiError(400, "Amount must be greater than zero");

        const correctDate = new Date(date);
        if (isNaN(correctDate.getTime())) {
            throw new ApiError(400, "Invalid date format.");
        }

        const transactionData = {
            user: user._id,
            title: title,
            amount: amount,
            date: correctDate,
            type: type,
            category: category,
            note: note
        }
        await Transaction.create(transactionData);
        const transactions = await Transaction.find({user:user._id});
        return res
            .status(201)
            .json(new ApiResponse(201, {transactions}, "Saved successfully"))
    }
);

const deleteTransaction = asyncHandler(
    async (req: Request, res: Response): Promise<Response> => {
        const user = req.user;
        const { transactionId } = req.params;
        const deletedTransaction = await Transaction.findByIdAndDelete(transactionId);
        if (!deletedTransaction) {
            throw new ApiError(404, "Transaction not found");
        }
        const transactions = await Transaction.find({user:user._id});
        return res
            .status(200)
            .json(new ApiResponse(200, {transactions}, "Deleted successfully"))
    }
);

const editTransaction = asyncHandler(
    async (req: Request, res: Response): Promise<Response> => {
        const { transactionId } = req.params;
        const { title, amount, date, type, category, note }: { title: string; amount: number; date?: string; type: "income" | "expense"; category: string; note?: string } = req.body;
        const user = req.user;

        console.log(title, amount, date, type, category, note );

        if (!title || !amount || !date || !type || !category) {
            throw new ApiError(400, "Please provide all required fields.");
        }

        if (amount <= 0) throw new ApiError(400, "Amount must be greater than zero");


        const correctDate = new Date(date);
        if (isNaN(correctDate.getTime())) {
            throw new ApiError(400, "Invalid date format.");
        }

        const transactionData = {
            user: user._id,
            title: title,
            amount: amount,
            date: correctDate,
            type: type,
            category: category,
            note: note
        }

        const updatedTransaction = await Transaction.findOneAndUpdate({_id:transactionId,user:user._id},transactionData);

        if(!updatedTransaction){
            throw new ApiError(404,"Transaction not found");
        }

        const transactions = await Transaction.find({user:user._id});

        return res
        .status(200)
        .json(new ApiResponse(200,{transactions},"Updated successfully"))
    }
);

const getTransactions = asyncHandler(
    async(req:Request, res:Response):Promise<Response>=>{
        const user = req.user;
        const transactions = await Transaction.find({user:user._id});

        return res
        .status(200)
        .json(new ApiResponse(200,{transactions},"Transactions fetched successfully"));
    }
);

export {
createTransaction,
deleteTransaction,
editTransaction,
getTransactions
}