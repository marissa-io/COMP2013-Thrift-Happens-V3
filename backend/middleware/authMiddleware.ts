import type {Request, Response, NextFunction} from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
const {JWT_SECRET} = process.env;

interface AuthUser{ //lives in this file only
    id:string;
    username: string;
    role: "admin" | "customer"; //union
}

export function authenticateUser(request: Request, response: Response, next: NextFunction){
    const authHeader = request.headers.authorization;

    if(!authHeader?.startsWith("Bearer ")){ //needs space because what follows is the full token
        return response.status(401).send({message: "Authentication required"});
    }
    const token = authHeader.split(" ")[1]; //index 1 is the token
    try{
        const user = jwt.verify(token, JWT_SECRET!) as AuthUser; //verify token against process.env
        response.locals.user = user;
    } catch{
       return response.status(401).send({message: "Invalid or expired token"});
    }
    next();
}

export function requireAdmin(
    request: Request,
    response: Response,
    next: NextFunction
){
    if(response.locals.user?.role !== "admin"){
       return response.status(403).send({message: "Administrator access required"});
    }
    next();
}



