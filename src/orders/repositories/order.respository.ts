import { Db } from "mongodb";
import { OrderEntity } from "../domain/entities/order.entity";
import { Collections } from "../../db/collections";
import { OrderRepositoryInterface } from "../domain/repositories/repository.interface";

export class OrderRepository implements OrderRepositoryInterface<OrderEntity> {
  constructor(private readonly mongoDb: Db) {}
  async create(entity: OrderEntity): Promise<OrderEntity> {
    try {
      const result = await this.mongoDb
        .collection(Collections.ORDERS)
        .insertOne(entity.toDocument());

      const createdOrder = new OrderEntity(
        {
          name: entity.name,
          createdAt: entity.createdAt,
          updatedAt: entity.updatedAt,
        },
        result.insertedId.toString()
      );

      return createdOrder;
    } catch (error) {
      console.error(error);
      throw new Error("Failed to create order");
    }
  }
}
