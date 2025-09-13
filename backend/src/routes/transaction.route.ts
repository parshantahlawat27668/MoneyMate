import {Router} from "express"
import { createTransaction, deleteTransaction, editTransaction, getTransactions } from "../controllers/transaction.controller";
import { verifyJWT } from "../middlewares/auth.middleware";

const router = Router();

router.route("/").get(verifyJWT,getTransactions);
router.route("/").post(verifyJWT,createTransaction);
router.route("/:transactionId").put(verifyJWT,editTransaction);
router.route("/:transactionId").delete(verifyJWT,deleteTransaction);



export default router;