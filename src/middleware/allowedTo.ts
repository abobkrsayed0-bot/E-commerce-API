import { Response, NextFunction } from "express";
import { ExtendRequest } from "../types/extendedRequest";

const allowedTo = (req: ExtendRequest, res: Response, next: NextFunction) => {
  if (req.user.role !== "admin") {
    res.status(403).json("You are not authorized to perform this action!");
    return;
  }
  next();
};

export default allowedTo;