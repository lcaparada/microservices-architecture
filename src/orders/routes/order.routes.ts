import { Router } from "express";
import { OrderControllers } from "../controllers/order.controllers";
import { CreateOrderUseCase } from "../use-cases/create-order.use-case";
import { OrderRepository } from "../repositories/order.respository";
import { MongoClient } from "mongodb";
import { RabbitMQPublisher } from "../../shared/infrastructure/messaging/rabbitmq-publisher";

export async function createOrderRoutes(mongoClient: MongoClient) {
  const router = Router();
  const db = mongoClient.db();

  const messagePublisher = new RabbitMQPublisher("order.events");
  await messagePublisher.connect();

  const orderRepository = new OrderRepository(db);
  const createOrderUseCase = new CreateOrderUseCase(
    orderRepository,
    messagePublisher
  );
  const orderControllers = new OrderControllers(createOrderUseCase);

  router.post("/", orderControllers.createOrder.bind(orderControllers));

  return router;
}
