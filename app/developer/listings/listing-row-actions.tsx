"use client";

import { useState } from "react";
import { setListingLive } from "./actions";

type Props = {
  id: string;
  status: string;
};

export function ListingRowActions({ id, status }: Props) {
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (status === "live") {
    return <span className="text-xs text-emerald-600">Live</span>;
  }

  async function onPublish() {
    setMsg(null);
    setPending(true);
    try {
      const result = await setListingLive(id);
      if (result && "error" in result && result.error) {
        setMsg(result.error);
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={onPublish}
        className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-60"
      >
        {pending ? "…" : "Publikasikan (live)"}
      </button>
      {msg ? <span className="max-w-[200px] text-right text-xs text-red-600">{msg}</span> : null}
    </div>
  );
}
