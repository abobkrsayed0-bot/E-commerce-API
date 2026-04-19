import { Request, Response } from "express";
import productModel from "../models/productModel";

//get All products
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await productModel.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

//get product by id
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      res.status(404).json("Product not found!");
      return;
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};


//add product
export const addProduct = async (req: Request, res: Response) => {
  try {
    const { title, image, price, stock } = req.body;
    const product = await productModel.create({ title, image, price, stock });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};


//update product
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await productModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!product) {
      res.status(404).json("Product not found!");
      return;
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

//delete product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await productModel.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404).json("Product not found!");
      return;
    }
    res.status(200).json("Product deleted successfully!");
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};