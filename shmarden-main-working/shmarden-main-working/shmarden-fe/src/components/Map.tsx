"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Parcel } from "@shmarden-utils/types/index";

interface MapProps {
  parcels: Parcel[];
  selectedParcelId: string | null;
  onParcelClick: (id: string) => void;
}

export function Map({ parcels, selectedParcelId, onParcelClick }: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors",
          },
        },
        layers: [
          {
            id: "osm",
            type: "raster",
            source: "osm",
          },
        ],
      },
      center: [-122.415, 37.775],
      zoom: 14,
    });

    map.current.on("load", () => {
      if (!map.current) return;

      // Add parcels source
      map.current.addSource("parcels", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: parcels.map((parcel) => ({
            type: "Feature" as const,
            id: parcel.id,
            geometry: parcel.geometry,
            properties: {
              id: parcel.id,
              address: parcel.address,
              ownerName: parcel.ownerName,
            },
          })),
        },
      });

      // Add parcels fill layer
      map.current.addLayer({
        id: "parcels-fill",
        type: "fill",
        source: "parcels",
        paint: {
          "fill-color": "#1976d2",
          "fill-opacity": 0.3,
        },
      });

      // Add parcels outline layer
      map.current.addLayer({
        id: "parcels-outline",
        type: "line",
        source: "parcels",
        paint: {
          "line-color": "#1976d2",
          "line-width": 2,
        },
      });

      // Click handler for parcels
      map.current.on("click", "parcels-fill", (e) => {
        if (e.features && e.features[0]) {
          const id = e.features[0].properties?.id;
          if (id) onParcelClick(id);
        }
      });

      // Change cursor on hover
      map.current.on("mouseenter", "parcels-fill", () => {
        if (map.current) map.current.getCanvas().style.cursor = "pointer";
      });

      map.current.on("mouseleave", "parcels-fill", () => {
        if (map.current) map.current.getCanvas().style.cursor = "";
      });
    });

    return () => {
      map.current?.remove();
    };
  }, [parcels, onParcelClick]);

  // Highlight selected parcel
  useEffect(() => {
    if (!map.current || !map.current.isStyleLoaded()) return;

    if (selectedParcelId) {
      map.current.setPaintProperty("parcels-fill", "fill-opacity", [
        "case",
        ["==", ["get", "id"], selectedParcelId],
        0.6,
        0.3,
      ]);
    } else {
      map.current.setPaintProperty("parcels-fill", "fill-opacity", 0.3);
    }
  }, [selectedParcelId]);

  return (
    <div ref={mapContainer} style={{ width: "100%", height: "100%" }}>
      {/* BUG: Missing key prop in the parcels mapping below */}
      {parcels.map((parcel) => (
        <div
          key={parcel.id}
          data-parcel-id={parcel.id}
          style={{ display: "none" }}
        />
      ))}
    </div>
  );
}
