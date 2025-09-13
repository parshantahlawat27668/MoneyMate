import mongoose,{Schema, Document, Model} from "mongoose";

interface ITransaction extends Document{
    user:mongoose.Types.ObjectId;
    title:string;
    type:"income" | "expense";
    category:string;
    amount:number;
    date?:Date;
    note?:string;
}

const transactionSchema = new Schema<ITransaction>({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        trim:true,
        required:true,
    },
    type:{
        type:String,
        required:true,
        enum:["income","expense"]
    },
    category:{
        type:String,
        required:true,
        trim:true
    },
    amount:{
        type:Number,
        required:true,
         min: [0, "Amount cannot be negative"]
    },
    date:{
        type:Date,
        required:true
    },
    note:{
        type:String,
    }

},{timestamps:true});

const Transaction:Model<ITransaction> = mongoose.model<ITransaction>("Transaction",transactionSchema);
export default Transaction;