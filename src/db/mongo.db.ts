import { MongoClient, Db } from "mongodb";

class MongoDb {
  private client: MongoClient;

  constructor(private readonly uri: string) {
    if (!this.uri) {
      throw new Error("MONGO_URI is not set");
    }
    this.client = new MongoClient(this.uri);
  }

  async connect(): Promise<void> {
    await this.client.connect();
  }

  getDb(): Db {
    return this.client.db();
  }

  getClient(): MongoClient {
    return this.client;
  }
}

export const mongoDb = new MongoDb(
  process.env.MONGO_URI || "mongodb://localhost:27017"
);
