export interface MessageConsumer {
  startConsuming(
    queueName: string,
    onMessage: (eventType: string, data: any) => Promise<void>
  ): Promise<void>;
  stopConsuming(): Promise<void>;
}
