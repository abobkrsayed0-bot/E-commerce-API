import { Response } from "express";
import { orderModel } from "../models/orderModel";
import { ExtendRequest } from "../types/extendedRequest";
import mongoose from "mongoose";

export const getOrders = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const orders = await orderModel.find({ userId });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

export const getOrderById = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    
    const order = await orderModel.findOne({ _id: new mongoose.Types.ObjectId(id as string), userId });    
    if (!order) {
      res.status(404).json("Order not found!");
      return;
    }
    res.status(200).json(order);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};