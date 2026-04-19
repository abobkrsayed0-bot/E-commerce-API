import { Response } from "express";
import { ICartItem, cartModel } from "../models/cartModel";
import productModel from "../models/productModel";
import { IOrderItem, orderModel } from "../models/orderModel";
import { ExtendRequest } from "../types/extendedRequest";

const createCartForUser = async (userId: string) => {
  const cart = await cartModel.create({ userId, totalAmount: 0 });
  await cart.save();
  return cart;
};

const getActiveCartForUser = async (userId: string, populateProduct?: boolean) => {
  let cart;
  if (populateProduct) {
    cart = await cartModel.findOne({ userId, status: "active" }).populate("items.product");
  } else {
    cart = await cartModel.findOne({ userId, status: "active" });
  }
  if (!cart) {
    cart = await createCartForUser(userId);
  }
  return cart;
};

const calculateCartTotalItems = ({ cartItems }: { cartItems: ICartItem[] }) => {
  return cartItems.reduce((sum, product) => {
    sum += product.quantity * product.unitPrice;
    return sum;
  }, 0);
};

export const getCart = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const cart = await getActiveCartForUser(userId, true);
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

export const addItemToCart = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;
    const cart = await getActiveCartForUser(userId);

    const existsInCart = cart.items.find((p) => p.product.toString() === productId);
    if (existsInCart) {
      res.status(400).json("Item already exists in cart!");
      return;
    }

    const product = await productModel.findById(productId);
    if (!product) {
      res.status(400).json("Product not found!");
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json("Low stock for item");
      return;
    }

    cart.items.push({ product: productId, unitPrice: product.price, quantity });
    cart.totalAmount += product.price * quantity;
    await cart.save();

    res.status(200).json(await getActiveCartForUser(userId, true));
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

export const updateItemInCart = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const { quantity } = req.body;
    const { productId } = req.params;
    const cart = await getActiveCartForUser(userId);

    const existsInCart = cart.items.find((p) => p.product.toString() === productId);
    if (!existsInCart) {
      res.status(400).json("Item does not exist in cart");
      return;
    }

    const product = await productModel.findById(productId);
    if (!product) {
      res.status(400).json("Product not found!");
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json("Low stock for item");
      return;
    }

    const otherCartItems = cart.items.filter((p) => p.product.toString() !== productId);
    let total = calculateCartTotalItems({ cartItems: otherCartItems });
    existsInCart.quantity = quantity;
    total += existsInCart.quantity * existsInCart.unitPrice;
    cart.totalAmount = total;
    await cart.save();

    res.status(200).json(await getActiveCartForUser(userId, true));
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

export const deleteItemInCart = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;
    const cart = await getActiveCartForUser(userId);

    const existsInCart = cart.items.find((p) => p.product.toString() === productId);
    if (!existsInCart) {
      res.status(400).json("Item does not exist in cart");
      return;
    }

    const otherCartItems = cart.items.filter((p) => p.product.toString() !== productId);
    cart.items = otherCartItems;
    cart.totalAmount = calculateCartTotalItems({ cartItems: otherCartItems });
    await cart.save();

    res.status(200).json(await getActiveCartForUser(userId, true));
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

export const clearCart = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const cart = await getActiveCartForUser(userId);
    cart.items = [];
    cart.totalAmount = 0;
    await cart.save();

    res.status(200).json(await getActiveCartForUser(userId, true));
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};

export const checkout = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const { address } = req.body;

    if (!address) {
      res.status(400).json("Please add the address");
      return;
    }

    const cart = await getActiveCartForUser(userId);
    const orderItems: IOrderItem[] = [];

    for (const item of cart.items) {
      const product = await productModel.findById(item.product);
      if (!product) {
        res.status(400).json("Product not found");
        return;
      }
      orderItems.push({
        productTitle: product.title,
        productImage: product.image,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      });
    }

    const order = await orderModel.create({
      orderItems,
      total: cart.totalAmount,
      address,
      userId,
    });
    await order.save();

    cart.status = "completed";
    await cart.save();

    res.status(200).json(order);
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
};