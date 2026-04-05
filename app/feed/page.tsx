import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";
import { PostCard } from "@/components/feed/post-card";

export const dynamic = "force-dynamic";

export type FeedPost = {
  id: string; caption: string | null; likes_count: number; created_at: string;
  publisher_id: string; listing_id: string | null;
  post_images: { storage_path: string; position: number }[];
  profiles: { legal_name: string | null; kind: string } | null;
  listings: { title: string; normalized_address: string } | null;
  isLiked: boolean; isSaved: boolean;
};

export default async function FeedPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const raw = rawSupabase(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: posts, error } = await raw
    .from("posts")
    .select(`id, caption, likes_count, created_at, publisher_id, listing_id,
      post_images ( storage_path, position ),
      profiles ( legal_name, kind ),
      listings ( title, normalized_address )`)
    .order("created_at", { ascending: false })
    .limit(30);

  let likedIds = new Set<string>();
  let savedIds = new Set<string>();
  if (user) {
    const [{ data: likes }, { data: saves }] = await Promise.all([
      raw.from("post_likes").select("post_id").eq("user_id", user.id),
      raw.from("saved_posts").select("post_id").eq("user_id", user.id),
    ]);
    likedIds = new Set((likes ?? []).map((l: { post_id: string }) => l.post_id));
    savedIds = new Set((saves ?? []).map((s: { post_id: string }) => s.post_id));
  }

  const rawPosts = (posts ?? []) as unknown as Omit<FeedPost, "isLiked" | "isSaved">[];
  const enriched: FeedPost[] = rawPosts.map((p) => ({
    ...p, isLiked: likedIds.has(p.id), isSaved: savedIds.has(p.id),
  }));

  return (
    <div className="feed-container">
      <div className="px-4 py-3 border-b border-[#222] flex items-center justify-between">
        <h1 className="text-sm font-semibold text-[#888] tracking-widest uppercase">Feed</h1>
        {!user && (
          <a href="/login" className="text-xs text-white underline-offset-2 hover:underline">
            Masuk untuk interaksi
          </a>
        )}
      </div>
      {error && <p className="px-4 py-8 text-sm text-red-400">{(error as {message:string}).message}</p>}
      {enriched.length === 0 && !error && (
        <div className="flex flex-col items-center justify-center px-8 py-24 text-center">
          <p className="text-4xl mb-4">🏗</p>
          <p className="text-sm font-semibold text-white mb-2">Feed masih kosong</p>
          <p className="text-xs text-[#555] leading-relaxed">
            Developer posting dari{" "}
            <a href="/developer/posts" className="text-white underline-offset-2 hover:underline">
              Jackton Developer → Postingan feed
            </a>.
          </p>
        </div>
      )}
      {enriched.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
