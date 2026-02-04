import * as amqp from "amqplib";
import { MessageConsumer } from "../../domain/messaging/message-consumer.interface";

export class RabbitMQConsumer implements MessageConsumer {
  private connection: amqp.ChannelModel | null = null;
  private channel: amqp.Channel | null = null;
  private isConsuming: boolean = false;

  async connect(): Promise<void> {
    try {
      const rabbitmqUrl =
        process.env.RABBITMQ_URL || "amqp://guest:guest@localhost:5672";
      this.connection = await amqp.connect(rabbitmqUrl);
      this.channel = await this.connection.createChannel();

      console.log("✅ Consumer conectado ao RabbitMQ");
    } catch (error) {
      console.error("❌ Erro ao conectar consumer ao RabbitMQ:", error);
      throw error;
    }
  }

  async startConsuming(
    queueName: string,
    onMessage: (eventType: string, data: any) => Promise<void>
  ): Promise<void> {
    if (!this.channel) {
      throw new Error("RabbitMQ não está conectado");
    }

    try {
      await this.channel.assertQueue(queueName, {
        durable: true,
      });

      await this.channel.prefetch(1);

      this.isConsuming = true;

      console.log(`📥 Aguardando mensagens na fila ${queueName}...`);

      await this.channel.consume(
        queueName,
        async (message) => {
          if (!message) {
            return;
          }

          try {
            const content = JSON.parse(message.content.toString());
            const { eventType, data } = content;

            console.log(`📨 Mensagem recebida: ${eventType}`);

            await onMessage(eventType, data);

            this.channel?.ack(message);
            console.log(`✅ Mensagem ${eventType} processada com sucesso`);
          } catch (error) {
            console.error("❌ Erro ao processar mensagem:", error);

            this.channel?.nack(message, false, false);
          }
        },
        {
          noAck: false,
        }
      );
    } catch (error) {
      console.error("❌ Erro ao iniciar consumo:", error);
      throw error;
    }
  }

  async stopConsuming(): Promise<void> {
    this.isConsuming = false;
    if (this.channel) {
      await this.channel.close();
    }
    if (this.connection) {
      await this.connection.close();
    }
    console.log("🛑 Consumer parado");
  }

  getIsConsuming(): boolean {
    return this.isConsuming;
  }
}
