"use client";
import { useState, useTransition } from "react";
import { updateLeadStage } from "./actions";

const STAGES = ["new","qualified","visit_scheduled","negotiation","won","lost"];
const LABEL: Record<string, string> = {
  new:"Baru", qualified:"Qualified", visit_scheduled:"Kunjungan",
  negotiation:"Negosiasi", won:"Berhasil", lost:"Gagal",
};

export function LeadStageActions({ leadId, currentStage }: { leadId: string; currentStage: string }) {
  const [stage, setStage] = useState(currentStage);
  const [, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value;
    setStage(next);
    startTransition(() => { updateLeadStage(leadId, next); });
  }

  return (
    <select value={stage} onChange={handleChange}
      className="bg-[#111] border border-[#2a2a2a] rounded-lg px-2 py-1.5 text-xs text-white cursor-pointer hover:border-[#444] transition-colors">
      {STAGES.map((s) => (
        <option key={s} value={s}>{LABEL[s]}</option>
      ))}
    </select>
  );
}
