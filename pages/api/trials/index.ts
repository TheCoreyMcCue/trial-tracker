import type { NextApiRequest, NextApiResponse } from "next";
import { connectToDatabase } from "@/lib/mongo";
import Trial from "@/models/Trial";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await connectToDatabase();

  if (req.method === "POST") {
    try {
      const trial = await Trial.create(req.body);
      return res.status(201).json(trial);
    } catch (err) {
      return res
        .status(400)
        .json({ error: "Failed to create trial", details: err });
    }
  }

  if (req.method === "GET") {
    try {
      const trials = await Trial.find({});
      return res.status(200).json(trials);
    } catch (err) {
      return res
        .status(500)
        .json({ error: "Failed to fetch trials", details: err });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
