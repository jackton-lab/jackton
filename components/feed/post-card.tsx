"use client";
import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { toggleLike, toggleSave } from "@/app/feed/actions";

type PostImage = { storage_path: string; position: number };
type PostData = {
  id: string;
  caption: string | null;
  likes_count: number;
  created_at: string;
  publisher_id: string;
  listing_id: string | null;
  post_images: PostImage[];
  profiles: { legal_name: string | null; kind: string } | null;
  listings: { title: string; normalized_address: string } | null;
  isLiked: boolean;
  isSaved: boolean;
};

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
function imgUrl(p: string) {
  return `${SUPABASE_URL}/storage/v1/object/public/post-images/${p}`;
}
function timeAgo(d: string) {
  const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
  if (m < 1) return "baru saja";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}j`;
  return `${Math.floor(h / 24)}h`;
}

export function PostCard({ post }: { post: PostData }) {
  const [liked, setLiked] = useState(post.isLiked);
  const [saved, setSaved] = useState(post.isSaved);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [imgIdx, setImgIdx] = useState(0);
  const [likeBlip, setLikeBlip] = useState(false);
  const [, startTransition] = useTransition();

  const images = [...post.post_images].sort((a, b) => a.position - b.position);
  const publisherName = post.profiles?.legal_name ?? "Developer";
  const isVerified = post.profiles?.kind === "developer" || post.profiles?.kind === "owner";

  function handleLike() {
    const next = !liked;
    setLiked(next);
    setLikesCount((c) => c + (next ? 1 : -1));
    if (next) { setLikeBlip(true); setTimeout(() => setLikeBlip(false), 300); }
    startTransition(() => { toggleLike(post.id, !next); });
  }

  function handleSave() {
    const next = !saved;
    setSaved(next);
    startTransition(() => { toggleSave(post.id, !next); });
  }

  return (
    <article className="post-card">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-2.5">
        <div className="h-8 w-8 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-white">{publisherName.charAt(0).toUpperCase()}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-white truncate">{publisherName}</span>
            {isVerified && (
              <svg className="h-3.5 w-3.5 flex-shrink-0" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="7" fill="white"/>
                <path d="M4 7l2 2 4-4" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          {post.listings && (
            <p className="text-[11px] text-[#666] leading-none mt-0.5 truncate">{post.listings.normalized_address}</p>
          )}
        </div>
        <span className="text-[11px] text-[#444] flex-shrink-0">{timeAgo(post.created_at)}</span>
      </div>

      {/* Image area */}
      {images.length > 0 ? (
        <div className="post-img-wrap">
          <img src={imgUrl(images[imgIdx].storage_path)} alt={post.listings?.title ?? "properti"} />
          {/* Multi-image dots */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
              {images.map((_, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${i === imgIdx ? "w-4 bg-white" : "w-1.5 bg-white/40"}`} />
              ))}
            </div>
          )}
          {/* Swipe hints */}
          {images.length > 1 && imgIdx < images.length - 1 && (
            <button onClick={() => setImgIdx((i) => Math.min(i + 1, images.length - 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-black/50 flex items-center justify-center text-white text-lg">
              ›
            </button>
          )}
          {images.length > 1 && imgIdx > 0 && (
            <button onClick={() => setImgIdx((i) => Math.max(i - 1, 0))}
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-black/50 flex items-center justify-center text-white text-lg">
              ‹
            </button>
          )}
        </div>
      ) : (
        <div className="post-img-wrap flex items-center justify-center">
          <span className="text-[#333] text-sm">Belum ada foto</span>
        </div>
      )}

      {/* Action bar */}
      <div className="flex items-center gap-4 px-4 pt-2.5 pb-1">
        {/* Like */}
        <button onClick={handleLike} className="flex items-center gap-1.5 group">
          <svg className={`h-6 w-6 transition-all ${likeBlip ? "like-blip" : ""}`} viewBox="0 0 24 24" fill={liked ? "#ff3b30" : "none"} stroke={liked ? "#ff3b30" : "white"} strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        {/* Comment placeholder */}
        <button className="flex items-center">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
        {/* Share placeholder */}
        <button className="flex items-center">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
        {/* Save — pushed to right */}
        <button onClick={handleSave} className="ml-auto flex items-center">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill={saved ? "white" : "none"} stroke="white" strokeWidth="1.5">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>

      {/* Likes count */}
      {likesCount > 0 && (
        <p className="px-4 text-sm font-semibold text-white">{likesCount.toLocaleString("id-ID")} suka</p>
      )}

      {/* Caption */}
      {post.caption && (
        <p className="px-4 pt-1 pb-1 text-sm text-[#ccc] leading-[1.45]">
          <span className="font-semibold text-white mr-1">{publisherName}</span>
          {post.caption}
        </p>
      )}

      {/* Listing link */}
      {post.listing_id && (
        <div className="px-4 pb-3 pt-1">
          <Link href={`/project/${post.listing_id}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2a2a] px-3 py-2 text-xs font-semibold text-white hover:border-white/30 transition-colors w-full justify-center">
            Lihat detail properti →
          </Link>
        </div>
      )}
    </article>
  );
}
