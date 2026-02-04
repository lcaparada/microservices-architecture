import express from "express";
import { createOrderRoutes } from "./orders/routes/order.routes";
import { mongoDb } from "./db/mongo.db";

const app = express();

app.use(express.json());

async function startServer() {
  try {
    await mongoDb.connect();
    console.log("✅ Conectado ao MongoDB");

    const orderRoutes = await createOrderRoutes(mongoDb.getClient());
    app.use("/order", orderRoutes);

    app.listen(3000, () => {
      console.log("Server is running on port 3000 🔥");
    });
  } catch (error) {
    console.error("❌ Erro ao iniciar servidor:", error);
    process.exit(1);
  }
}

startServer();
