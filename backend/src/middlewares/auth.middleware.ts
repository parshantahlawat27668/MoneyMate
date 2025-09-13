
import { Response, Request, NextFunction } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/apiError";
import User, { IUser } from "../models/user.model";
import jwt,{JwtPayload} from "jsonwebtoken"

interface ITokenPayload extends JwtPayload {
  _id:string;
}

declare module "express-serve-static-core" {
  interface Request {
    user?: IUser;
  }
}

export const verifyJWT = asyncHandler(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const token = 
      req.cookies?.accessToken ||
      req.header("authorization")?.replace("Bearer ", "");

      if(!token){
        throw new ApiError(401,"Unauthorized request");
      }

      const decoded = jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET as string
      ) as ITokenPayload;

      if(!decoded || !decoded._id){
        throw new ApiError(401, "Invalid token payload");
      }

      const user:IUser | null = await User.findById(decoded._id);

      if(!user){
        throw new ApiError(401,"Invalid access token");
      }

      req.user = user;
      next();

    } catch (error) {

      throw new ApiError(401, "Invalid access");
    }
  }
);
