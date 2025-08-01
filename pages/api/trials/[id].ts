import type { NextApiRequest, NextApiResponse } from "next";
import { connectToDatabase } from "@/lib/mongo";
import Trial from "../../../models/Trial";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await connectToDatabase();

  const { id } = req.query;

  if (req.method === "GET") {
    try {
      const trial = await Trial.findById(id);
      if (!trial) return res.status(404).json({ error: "Trial not found" });
      return res.status(200).json(trial);
    } catch (err) {
      return res.status(400).json({ error: "Invalid trial ID", details: err });
    }
  }

  if (req.method === "PUT") {
    try {
      const updated = await Trial.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!updated) return res.status(404).json({ error: "Trial not found" });
      return res.status(200).json(updated);
    } catch (err) {
      return res
        .status(400)
        .json({ error: "Failed to update trial", details: err });
    }
  }

  if (req.method === "DELETE") {
    try {
      const deleted = await Trial.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: "Trial not found" });
      return res.status(200).json({ message: "Trial deleted" });
    } catch (err) {
      return res
        .status(400)
        .json({ error: "Failed to delete trial", details: err });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
