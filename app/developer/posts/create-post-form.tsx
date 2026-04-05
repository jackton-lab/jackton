"use client";
import { useState, useRef, useTransition } from "react";
import { createPostAction } from "./actions";

type Listing = { id: string; title: string };

export function CreatePostForm({ listings }: { listings: Listing[] }) {
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [caption, setCaption] = useState("");
  const [listingId, setListingId] = useState("");
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const [, startTransition] = useTransition();

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const arr = Array.from(files).slice(0, 5);
    setImages(arr);
    setPreviews(arr.map((f) => URL.createObjectURL(f)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (images.length === 0) { setErrMsg("Pilih minimal 1 foto."); return; }
    setStatus("uploading"); setErrMsg("");
    const fd = new FormData();
    images.forEach((f) => fd.append("images", f));
    fd.append("caption", caption);
    if (listingId) fd.append("listing_id", listingId);
    startTransition(async () => {
      const res = await createPostAction(fd);
      if (res?.error) { setStatus("error"); setErrMsg(res.error); }
      else { setStatus("done"); setImages([]); setPreviews([]); setCaption(""); setListingId(""); }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-[#222] bg-[#111] p-5 space-y-4">
      <h2 className="text-sm font-semibold text-white">Buat postingan baru</h2>
      <div onClick={() => fileRef.current?.click()}
        className="border border-dashed border-[#333] rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#555] transition-colors min-h-[120px]">
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden"
          onChange={(e) => handleFiles(e.target.files)} />
        {previews.length === 0 ? (
          <><span className="text-2xl mb-2">📷</span><span className="text-xs text-[#666]">Tap untuk pilih foto (maks. 5)</span></>
        ) : (
          <div className="flex gap-2 flex-wrap justify-center">
            {previews.map((src, i) => <img key={i} src={src} alt="" className="h-20 w-20 object-cover rounded-lg" />)}
          </div>
        )}
      </div>
      <div>
        <label className="text-xs text-[#666] block mb-1">Tautkan ke proyek</label>
        <select value={listingId} onChange={(e) => setListingId(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white">
          <option value="">— Tidak ditautkan —</option>
          {listings.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs text-[#666] block mb-1">Caption</label>
        <textarea value={caption} onChange={(e) => setCaption(e.target.value)} rows={3}
          placeholder="Deskripsikan properti ini..."
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white placeholder-[#444] resize-none" />
      </div>
      {errMsg && <p className="text-xs text-red-400">{errMsg}</p>}
      {status === "done" && <p className="text-xs text-green-400">✓ Postingan berhasil dibuat!</p>}
      <button type="submit" disabled={status === "uploading"}
        className="w-full rounded-lg bg-white text-black text-sm font-semibold py-2.5 hover:bg-zinc-100 disabled:opacity-50 transition-colors">
        {status === "uploading" ? "Mengupload..." : "Posting sekarang"}
      </button>
    </form>
  );
}
