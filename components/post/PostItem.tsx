import { getNewsImage } from "@/common/utils/newsImage";
import NewsImage from "@/components/post/NewsImage";
import { Post } from "@/types/index";

/** Strip BBCode/HTML and collapse whitespace into a short plain-text excerpt. */
const getPostExcerpt = (contents: string) =>
  contents
    .replace(/\[img\b[^\]]*\][\s\S]*?\[\/img\]/gi, " ")
    .replace(/\[previewyoutube[^\]]*\][\s\S]*?\[\/previewyoutube\]/gi, " ")
    .replace(/\[\/?[^\]]+\]/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const formatDate = (unixSeconds: number) =>
  new Date(unixSeconds * 1000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const PostItem = ({ item }: { item: Post }) => {
  const image = getNewsImage(item.contents);
  const excerpt = getPostExcerpt(item.contents);

  return (
    <li>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card group flex flex-col overflow-hidden transition-colors hover:border-brand/50 sm:flex-row"
      >
        <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-elevated sm:aspect-auto sm:w-64">
          <NewsImage
            src={image}
            sizes="(min-width: 640px) 256px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
          <div className="flex flex-wrap items-center gap-2 text-xxs uppercase tracking-wider text-subtle">
            <span className="chip">{item.feedlabel}</span>
            <time dateTime={new Date(item.date * 1000).toISOString()}>
              {formatDate(item.date)}
            </time>
          </div>
          <h3 className="line-clamp-2 font-display text-lg font-semibold text-fg transition-colors group-hover:text-brand-strong">
            {item.title}
          </h3>
          {excerpt && <p className="line-clamp-3 text-sm text-muted">{excerpt}</p>}
          <span className="mt-auto text-xs text-subtle">
            {item.author || "Valve"} · Read on Steam ↗
          </span>
        </div>
      </a>
    </li>
  );
};
