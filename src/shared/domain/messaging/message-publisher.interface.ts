export interface MessagePublisher {
  publish(eventType: string, data: any): Promise<void>;
}
