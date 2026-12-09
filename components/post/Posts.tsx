import { PostItem } from "@/components/post/PostItem";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { Post } from "@/types/index";

const postsUrl =
  "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=570&count=10";

const getPosts = async (): Promise<Post[] | null> => {
  try {
    const res = await fetch(postsUrl, { next: { revalidate: 900 } });
    if (!res.ok) return null;
    const { appnews } = await res.json();
    return appnews.newsitems;
  } catch {
    return null;
  }
};

async function Posts() {
  const posts = await getPosts();

  return (
    <section aria-labelledby="news-heading">
      <h2 id="news-heading" className="mb-3 font-display text-lg font-semibold">
        Latest Dota 2 news
      </h2>
      {posts ? (
        <ul className="flex flex-col gap-4">
          {posts.map((item) => (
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
