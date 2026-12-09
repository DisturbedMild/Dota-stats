import Image, { ImageLoaderProps } from "next/image";

import { Post } from "@/types/index";

/** Steam clan images are referenced as `{STEAM_CLAN_IMAGE}/path/file.png`. */
const getPostImage = (contents: string): string | null => {
  const match = contents.match(/\[img\]\{STEAM_CLAN_IMAGE\}([^[]+)\[\/img\]/i);
  return match ? match[1] : null;
};

/** Strip BBCode/HTML and collapse whitespace into a short plain-text excerpt. */
const getPostExcerpt = (contents: string) =>
  contents
    .replace(/\[img\][\s\S]*?\[\/img\]/gi, " ")
    .replace(/\[\/?[^\]]+\]/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const imageLoader = ({ src, width, quality }: ImageLoaderProps) =>
  `https://clan.akamai.steamstatic.com/images${src.startsWith("/") ? "" : "/"}${src}?w=${width}&q=${quality || 75}`;

const formatDate = (unixSeconds: number) =>
  new Date(unixSeconds * 1000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const PostItem = ({ item }: { item: Post }) => {
  const image = getPostImage(item.contents);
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
          {image ? (
            <Image
              loader={imageLoader}
              src={image}
              fill
              sizes="(min-width: 640px) 256px, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              alt=""
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-brand/30 via-elevated to-base" />
          )}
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
