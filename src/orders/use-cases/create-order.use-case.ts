import { OrderEntity, OrderEntityProps } from "../domain/entities/order.entity";
import { OrderRepository } from "../repositories/order.respository";
import { MessagePublisher } from "../../shared/domain/messaging/message-publisher.interface";

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly messagePublisher: MessagePublisher
  ) {}

  async execute(name: string): Promise<OrderEntityProps> {
    try {
      const entity = new OrderEntity({
        name,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      const createdOrder = await this.orderRepository.create(entity);

      await this.messagePublisher.publish("ORDER_CREATED", {
        orderId: createdOrder.id,
        name: createdOrder.name,
        createdAt: createdOrder.createdAt,
      });

      return createdOrder.toJSON();
    } catch (error) {
      console.error(error);
      throw new Error("Failed to create order");
    }
  }
}
