"use client";

import type { ListingRow } from "@/lib/database.types";
import { setListingStatus } from "./actions";
import { useTransition } from "react";
import { useRouter } from "next/navigation";

const statuses: ListingRow["status"][] = ["draft", "in_review", "live", "paused", "archived"];

export function ListingTable({ rows }: { rows: ListingRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onStatusChange(id: string, status: ListingRow["status"]) {
    startTransition(async () => {
      await setListingStatus(id, status);
      router.refresh();
    });
  }

  if (!rows.length) {
    return <p className="mt-4 text-sm text-zinc-500">Belum ada listing.</p>;
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-600">
          <tr>
            <th className="px-4 py-3 font-medium">Judul</th>
            <th className="px-4 py-3 font-medium">Alamat (key)</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-zinc-100">
              <td className="px-4 py-3 text-zinc-900">{row.title}</td>
              <td className="px-4 py-3 text-zinc-600">{row.normalized_address}</td>
              <td className="px-4 py-3">
                <select
                  defaultValue={row.status}
                  disabled={pending}
                  onChange={(e) => onStatusChange(row.id, e.target.value as ListingRow["status"])}
                  className="rounded-md border border-zinc-300 bg-white px-2 py-1 text-zinc-900"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
