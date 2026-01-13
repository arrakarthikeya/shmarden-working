"use client";

import { useState } from "react";
import type { Parcel } from "@shmarden-utils/types/index";
import { ParcelHistory } from "./ParcelHistory";
import { ParcelNotes } from "./ParcelNotes";
import { Chat } from "./Chat";

interface ParcelPanelProps {
  parcel: Parcel;
  onClose: () => void;
}

type Tab = "details" | "history" | "notes" | "chat";

export function ParcelPanel({ parcel, onClose }: ParcelPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("details");

  return (
    <div className="panel">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>{parcel.address}</h2>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
          }}
        >
          ×
        </button>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === "details" ? "active" : ""}`}
          onClick={() => setActiveTab("details")}
        >
          Details
        </button>
        <button
          className={`tab ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          History
        </button>
        <button
          className={`tab ${activeTab === "notes" ? "active" : ""}`}
          onClick={() => setActiveTab("notes")}
        >
          Notes
        </button>
        <button
          className={`tab ${activeTab === "chat" ? "active" : ""}`}
          onClick={() => setActiveTab("chat")}
        >
          Chat
        </button>
      </div>

      {activeTab === "details" && (
        <div>
          <div className="panel-section">
            <h3>Owner</h3>
            <p>{parcel.ownerName}</p>
          </div>
          <div className="panel-section">
            <h3>Assessed Value</h3>
            <p>
              $
              {typeof parcel.assessedValue === "number"
                ? parcel.assessedValue.toLocaleString()
                : parcel.assessedValue}
            </p>
          </div>
          <div className="panel-section">
            <h3>Zoning</h3>
            <p>{parcel.zoning}</p>
          </div>
          <div className="panel-section">
            <h3>Acreage</h3>
            <p>{parcel.acreage} acres</p>
          </div>
        </div>
      )}

      {activeTab === "history" && <ParcelHistory parcelId={parcel.id} />}
      {activeTab === "notes" && <ParcelNotes parcelId={parcel.id} />}
      {activeTab === "chat" && <Chat parcelId={parcel.id} />}
    </div>
  );
}
