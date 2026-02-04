import { Request, Response } from "express";
import { CreateOrderUseCase } from "../use-cases/create-order.use-case";

export class OrderControllers {
  constructor(private readonly createOrderUseCase: CreateOrderUseCase) {}

  async createOrder(req: Request, res: Response) {
    try {
      const { name } = req.body;
      const order = await this.createOrderUseCase.execute(name);
      res.status(201).json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to create order" });
    }
  }
}
