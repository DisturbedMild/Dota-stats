import { Suspense } from "react";
import Link from "next/link";

import { fetchSteamNews } from "@/common/api/server";
import { PostItem } from "@/components/post/PostItem";
import { Skeleton } from "@/components/ui/loaders/Skeleton";
import { Post } from "@/types/index";

async function Posts() {
  const posts = await fetchSteamNews().catch((error: unknown) => {
    console.error(error);
    return null;
  });

  if (!posts) {
    return (
      <p className="mt-2 px-2 py-2 text-white">
        News are unavailable right now. Please try again later.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6 mt-2 px-2 py-2 w-full text-white">
      <div className="flex justify-between">
        <h1 className="text-2xl">Recent News:</h1>
        <Link href="posts">All posts --- </Link>
      </div>
      {posts.map((item: Post) => (
        <Suspense key={item.gid} fallback={<Skeleton />}>
          <PostItem item={item} />
        </Suspense>
      ))}
    </div>
  );
}

export default Posts;
