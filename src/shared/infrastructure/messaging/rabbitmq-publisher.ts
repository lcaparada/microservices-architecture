import * as amqp from "amqplib";
import { MessagePublisher } from "../../domain/messaging/message-publisher.interface";

export class RabbitMQPublisher implements MessagePublisher {
  private connection: amqp.Connection | null = null;
  private channel: amqp.Channel | null = null;
  private queueName: string;

  constructor(queueName: string = "order.events") {
    this.queueName = queueName;
  }

  async connect(): Promise<void> {
    try {
      const rabbitmqUrl =
        process.env.RABBITMQ_URL || "amqp://guest:guest@localhost:5672";
      this.connection = (await amqp.connect(
        rabbitmqUrl
      )) as unknown as amqp.Connection;
      this.channel = await (this.connection as any).createChannel();

      await this.channel!.assertQueue(this.queueName, {
        durable: true,
      });

      console.log("✅ Conectado ao RabbitMQ");
    } catch (error) {
      console.error("❌ Erro ao conectar ao RabbitMQ:", error);
      throw error;
    }
  }

  async publish(eventType: string, data: any): Promise<void> {
    if (!this.channel) {
      throw new Error("RabbitMQ não está conectado");
    }

    try {
      const message = JSON.stringify({
        eventType,
        data,
        timestamp: new Date().toISOString(),
      });

      const sent = this.channel.sendToQueue(
        this.queueName,
        Buffer.from(message),
        {
          persistent: true,
        }
      );

      if (sent) {
        console.log(
          `📤 Evento ${eventType} publicado na fila ${this.queueName}`
        );
      } else {
        console.log("⚠️ Fila cheia, mensagem não enviada");
        throw new Error("Fila cheia");
      }
    } catch (error) {
      console.error("❌ Erro ao publicar mensagem:", error);
      throw error;
    }
  }

  async close(): Promise<void> {
    if (this.channel) await this.channel.close();
    if (this.connection) {
      await (this.connection as any).close();
    }
  }
}
