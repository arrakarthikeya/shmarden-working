import { Router, Request, Response } from "express";
import {
  generateChatResponse,
  generateChatResponseStream,
} from "../services/chatService";
import type { ChatRequest } from "@shmarden-utils/types/index";

const router = Router();

// POST /api/chat - Chat endpoint
// BUG: Returns full response instead of streaming
router.post("/", async (req: Request, res: Response) => {
  try {
    const { message, parcelId } = req.body as ChatRequest;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // This should use streaming, but returns full response instead
    const response = await generateChatResponse(message, parcelId);
    res.json({ response });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({ error: errorMessage });
  }
});

// POST /api/chat/stream - Streaming chat endpoint (correctly implemented)
router.post("/stream", async (req: Request, res: Response) => {
  try {
    const { message, parcelId } = req.body as ChatRequest;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = generateChatResponseStream(message, parcelId);

    for await (const chunk of stream) {
      res.write(`data: ${JSON.stringify({ delta: chunk })}\n\n`);
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    if (!res.headersSent) {
      res.status(500).json({ error: errorMessage });
    } else {
      res.write(`data: ${JSON.stringify({ error: errorMessage })}\n\n`);
      res.end();
    }
  }
});

export default router;
