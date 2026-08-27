"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { countries } from "@/data/countries";
import type { Country } from "@/types/country";

export default function AseanMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    import("maplibre-gl").then((maplibregl) => {
      const map = new maplibregl.Map({
        container: mapContainer.current!,
        style: {
          version: 8,
          sources: {
            osm: {
              type: "raster",
              tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
              tileSize: 256,
              attribution: "&copy; OpenStreetMap contributors",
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
        center: [108, 12],
        zoom: 4.2,
        minZoom: 3,
        maxZoom: 8,
      });

      map.addControl(new maplibregl.NavigationControl(), "top-right");

      // Add markers for each country
      countries.forEach((country) => {
        const el = document.createElement("div");
        el.className = "country-marker";
        el.innerHTML = `
          <div class="group cursor-pointer">
            <div class="bg-ink text-bg px-3 py-1.5 text-xs font-semibold shadow-lg hover:bg-accent hover:text-ink transition-colors whitespace-nowrap">
              ${country.flag} ${country.name}
            </div>
          </div>
        `;
        el.style.cursor = "pointer";

        el.addEventListener("click", () => {
          setSelectedCountry(country);
        });

        new maplibregl.Marker({ element: el })
          .setLngLat([country.coordinates[1], country.coordinates[0]])
          .addTo(map);
      });

      mapRef.current = map;
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full">
      {/* Map container */}
      <div ref={mapContainer} className="h-full w-full" />

      {/* Country detail overlay */}
      {selectedCountry && (
        <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-bg/95 backdrop-blur-sm p-6 sm:p-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {selectedCountry.flag} Selected Country
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-ink">
                  {selectedCountry.name}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {selectedCountry.politics.system} · Population: {selectedCountry.population}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => router.push(`/explore/${selectedCountry.id}`)}
                  className="bg-ink px-4 py-2 text-xs font-semibold text-bg hover:bg-ink/90 transition-colors"
                >
                  Full Profile →
                </button>
                <button
                  onClick={() => setSelectedCountry(null)}
                  className="border border-border px-4 py-2 text-xs font-semibold text-ink hover:border-ink transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-muted">Youth Participation</p>
                <div className="mt-1 h-2 w-full bg-surface">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${selectedCountry.politics.youthParticipation}%` }}
                  />
                </div>
                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {selectedCountry.politics.youthParticipation}/100
                </p>
              </div>
              <div>
                <p className="text-xs text-muted">Ease of Business</p>
                <div className="mt-1 h-2 w-full bg-surface">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${selectedCountry.business.easeOfDoingBusiness}%` }}
                  />
                </div>
                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {selectedCountry.business.easeOfDoingBusiness}/100
                </p>
              </div>
              <div>
                <p className="text-xs text-muted">Economic Opportunity</p>
                <div className="mt-1 h-2 w-full bg-surface">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${selectedCountry.youth.economicOpportunity}%` }}
                  />
                </div>
                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {selectedCountry.youth.economicOpportunity}/100
                </p>
              </div>
              <div>
                <p className="text-xs text-muted">Digital Participation</p>
                <div className="mt-1 h-2 w-full bg-surface">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${selectedCountry.youth.digitalParticipation}%` }}
                  />
                </div>
                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {selectedCountry.youth.digitalParticipation}/100
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Country list sidebar (mobile fallback) */}
      <div className="absolute top-16 left-4 hidden max-h-[calc(100vh-8rem)] w-48 overflow-y-auto border border-border bg-bg/95 backdrop-blur-sm sm:block">
        <div className="p-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Countries
          </p>
          <div className="mt-2 space-y-0.5">
            {countries.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCountry(c)}
                className={`w-full text-left px-2 py-1.5 text-xs transition-colors ${
                  selectedCountry?.id === c.id
                    ? "bg-ink text-bg font-semibold"
                    : "text-ink hover:bg-surface"
                }`}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
