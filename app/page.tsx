import { Suspense } from "react";

import AsideMatches from "@/components/matches/AsideMatches";
import Posts from "@/components/post/Posts";
import PostsSkeleton from "@/components/post/PostsSkeleton";
import QuickLinks from "@/components/home/QuickLinks";

const HomePage = () => {
  return (
    <div className="space-y-8">
      <QuickLinks />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Suspense fallback={<PostsSkeleton />}>
          <Posts />
        </Suspense>
        <AsideMatches />
      </div>
    </div>
  );
};

export default HomePage;
