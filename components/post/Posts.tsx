import { fetchSteamNews } from "@/common/api/server";
import { PostItem } from "@/components/post/PostItem";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { Post } from "@/types/index";

async function Posts() {
  const posts = await fetchSteamNews().catch((error: unknown) => {
    console.error(error);
    return null;
  });

  return (
    <section aria-labelledby="news-heading">
      <h2 id="news-heading" className="mb-3 font-display text-lg font-semibold">
        Latest Dota 2 news
      </h2>
      {posts ? (
        <ul className="flex flex-col gap-4">
          {posts.map((item: Post) => (
            <PostItem key={item.gid} item={item} />
          ))}
        </ul>
      ) : (
        <ErrorState message="News from Steam is unavailable right now." />
      )}
    </section>
  );
}

export default Posts;
