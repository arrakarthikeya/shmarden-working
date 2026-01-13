import { Router, Request, Response } from "express";
import {
  getAllParcels,
  getParcelById,
  getParcelHistory,
  addNote,
  getParcelNotes,
} from "../services/parcelService";
import { requireAuth } from "../middleware/auth";
import type { Parcel } from "@shmarden-utils/types/index";

const router = Router();

// GET /api/parcels - List all parcels
router.get("/", (_req: Request, res: Response) => {
  const parcels = getAllParcels();
  res.json(parcels);
});

// GET /api/parcels/:id - Get single parcel
router.get("/:id", (req: Request, res: Response) => {
  const parcel = getParcelById(req.params.id);
  if (!parcel) {
    return res.status(404).json({ error: "Parcel not found" });
  }
  res.json(parcel);
});

// GET /api/parcels/:id/notes - Get notes for a parcel
router.get("/:id/notes", (req: Request, res: Response) => {
  const notes = getParcelNotes(req.params.id);
  res.json(notes);
});

// POST /api/parcels/:id/notes - Add a note (requires auth)
router.post("/:id/notes", requireAuth, (req: Request, res: Response) => {
  const { content, createdBy } = req.body;
  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }
  const note = addNote(req.params.id, content, createdBy || "anonymous");
  res.status(201).json(note);
});

// GET /api/parcels/:id/history - Get parcel history
router.get("/:id/history", (req: Request, res: Response) => {
  const history = getParcelHistory(req.params.id);
  res.json(history);
});

export default router;
