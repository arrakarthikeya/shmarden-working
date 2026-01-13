"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { ParcelNote } from "@shmarden-utils/types/index";

interface ParcelNotesProps {
  parcelId: string;
}

export function ParcelNotes({ parcelId }: ParcelNotesProps) {
  const [newNote, setNewNote] = useState("");
  const queryClient = useQueryClient();

  const {
    data: notes,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["parcelNotes", parcelId],
    queryFn: () => apiFetch<ParcelNote[]>(`/api/parcels/${parcelId}/notes`),
  });

  const addNoteMutation = useMutation({
    mutationFn: async (content: string) => {
      // This endpoint requires auth - uses buggy middleware
      return apiFetch<ParcelNote>(`/api/parcels/${parcelId}/notes`, {
        method: "POST",
        body: JSON.stringify({ content, createdBy: "User" }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parcelNotes", parcelId] });
      setNewNote("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.trim()) {
      addNoteMutation.mutate(newNote);
    }
  };

  if (isLoading) {
    return <div className="loading">Loading notes...</div>;
  }

  if (error) {
    return <div className="error">Error loading notes: {error.message}</div>;
  }

  return (
    <div className="notes-container">
      {notes && notes.length > 0 ? (
        notes.map((note) => (
          <div key={note.id} className="note-item">
            <p>{note.content}</p>
            <small>
              {note.createdBy} - {new Date(note.createdAt).toLocaleDateString()}
            </small>
          </div>
        ))
      ) : (
        <p>No notes yet. Add one below!</p>
      )}

      <form onSubmit={handleSubmit} className="note-form">
        <input
          type="text"
          className="note-input"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Add a note..."
        />
        <button
          type="submit"
          className="note-submit-btn"
          disabled={addNoteMutation.isPending}
        >
          {addNoteMutation.isPending ? "Adding..." : "Add"}
        </button>
      </form>

      {addNoteMutation.error && (
        <div className="error" style={{ marginTop: "8px" }}>
          Failed to add note: {addNoteMutation.error.message}
        </div>
      )}
    </div>
  );
}
