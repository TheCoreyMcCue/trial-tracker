import type { NextApiRequest, NextApiResponse } from "next";
import { connectToDatabase } from "@/lib/mongo";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await connectToDatabase();
    res.status(200).json({ message: "✅ MongoDB connection successful" });
  } catch (error) {
    console.error("MongoDB connection error:", error);
    res.status(500).json({ message: "❌ MongoDB connection failed", error });
  }
}
