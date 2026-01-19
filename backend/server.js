import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import bkashRoutes from "./routes/bkash.routes.js";
import orderRoutes from "./routes/order.routes.js"; // 🔹 new
import adminRoutes from "./routes/admin.routes.js"; // 🔹 new

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// 🔹 MongoDB connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// 🔹 Routes
app.use("/bkash", bkashRoutes);
app.use("/orders", orderRoutes);     // customer order
app.use("/admin", adminRoutes);      // admin dashboard

// server start
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});







const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://darazDB:uygKyL5vYBIqFkJ2@cluster0.q4p3h.mongodb.net/?appName=Cluster0";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);