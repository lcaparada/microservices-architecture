import { RabbitMQConsumer } from "../shared/infrastructure/messaging/rabbitmq-consumer";
import { NotificationService } from "./services/notification.service";

async function startOrderConsumer() {
  const consumer = new RabbitMQConsumer();
  const notificationService = new NotificationService();

  try {
    await consumer.connect();

    await consumer.startConsuming("order.events", async (eventType, data) => {
      switch (eventType) {
        case "ORDER_CREATED":
          await notificationService.sendOrderCreatedNotification(data);
          break;
        default:
          console.log(`⚠️ Tipo de evento desconhecido: ${eventType}`);
      }
    });

    // Mantém o processo rodando
    process.on("SIGINT", async () => {
      console.log("\n🛑 Encerrando consumer...");
      await consumer.stopConsuming();
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ Erro ao iniciar consumer:", error);
    process.exit(1);
  }
}

// Inicia o consumer
startOrderConsumer();
