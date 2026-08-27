"use client";

import { useMemo, useState } from "react";
import { getBubbleData } from "@/lib/datalab-utils";
import { getIndicatorById } from "@/data/datalab/indicators";

interface DataTableProps {
  xIndicator: string;
  yIndicator: string;
  sizeType: string;
  year: number;
}

type SortKey = "name" | "x" | "y" | "size";
type SortDir = "asc" | "desc";

export function DataTable({ xIndicator, yIndicator, sizeType, year }: DataTableProps) {
  const data = useMemo(
    () => getBubbleData(xIndicator, yIndicator, sizeType, year),
    [xIndicator, yIndicator, sizeType, year]
  );

  const xMeta = getIndicatorById(xIndicator);
  const yMeta = getIndicatorById(yIndicator);

  const [sortKey, setSortKey] = useState<SortKey>("y");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sortedData = useMemo(() => {
    const copy = [...data];
    copy.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "name": cmp = a.name.localeCompare(b.name); break;
        case "x": cmp = a.x - b.x; break;
        case "y": cmp = a.y - b.y; break;
        case "size": cmp = a.size - b.size; break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [data, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const arrow = (key: SortKey) => {
    if (sortKey !== key) return "";
    return sortDir === "asc" ? " \u2191" : " \u2193";
  };

  return (
    <div className="border border-border overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-surface">
            <th
              onClick={() => toggleSort("name")}
              className="px-3 py-2 font-semibold text-ink cursor-pointer hover:bg-surface/80 select-none"
            >
              Country{arrow("name")}
            </th>
            <th
              onClick={() => toggleSort("x")}
              className="px-3 py-2 font-semibold text-ink cursor-pointer hover:bg-surface/80 select-none"
            >
              {xMeta?.name ?? xIndicator}{arrow("x")}
            </th>
            <th
              onClick={() => toggleSort("y")}
              className="px-3 py-2 font-semibold text-ink cursor-pointer hover:bg-surface/80 select-none"
            >
              {yMeta?.name ?? yIndicator}{arrow("y")}
            </th>
            <th
              onClick={() => toggleSort("size")}
              className="px-3 py-2 font-semibold text-ink cursor-pointer hover:bg-surface/80 select-none"
            >
              Size Value{arrow("size")}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => (
            <tr key={row.countryId} className="border-b border-border hover:bg-surface/50">
              <td className="px-3 py-2 font-medium text-ink">{row.flag} {row.name}</td>
              <td className="px-3 py-2 font-mono text-muted">{row.x}</td>
              <td className="px-3 py-2 font-mono text-muted">{row.y}</td>
              <td className="px-3 py-2 font-mono text-muted">{Math.round(row.size * 100) / 100}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
