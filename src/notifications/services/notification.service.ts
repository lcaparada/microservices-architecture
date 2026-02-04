export class NotificationService {
  async sendOrderCreatedNotification(orderData: {
    orderId: string;
    name: string;
    createdAt: Date;
  }): Promise<void> {
    // Simula envio de notificação (email, SMS, push, etc)
    console.log("📧 Enviando notificação de pedido criado...");
    console.log(`   Pedido ID: ${orderData.orderId}`);
    console.log(`   Nome: ${orderData.name}`);
    console.log(`   Criado em: ${orderData.createdAt}`);
    console.log("✅ Notificação enviada com sucesso!");

    // Aqui você pode integrar com:
    // - Serviço de email (SendGrid, AWS SES, etc)
    // - Serviço de SMS (Twilio, etc)
    // - Push notifications
    // - Webhooks
  }
}
