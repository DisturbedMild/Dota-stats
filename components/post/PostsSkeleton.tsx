import { Skeleton, SkeletonText } from "@/components/ui/loaders/Skeleton";

const PostsSkeleton = () => (
  <div role="status" aria-label="Loading news" className="flex flex-col gap-4">
    <Skeleton className="h-6 w-48" />
    {Array.from({ length: 4 }, (_, i) => (
      <div key={i} className="card flex flex-col gap-4 p-4 sm:flex-row">
        <Skeleton className="aspect-[2/1] h-auto sm:h-32 sm:w-60" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-5 w-3/4" />
          <SkeletonText lines={2} />
        </div>
      </div>
    ))}
  </div>
);

export default PostsSkeleton;
