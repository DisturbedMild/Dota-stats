"use client";

import Image, { type ImageLoaderProps } from "next/image";

import { Ability } from "@/common/types";

const imageLoader = ({ src, width }: ImageLoaderProps) => {
  return `https://cdn.cloudflare.steamstatic.com${src}?w=${width}`;
};

const AghanimPopupDescription = ({ dname, img, attrib, desc }: Ability) => {
  return (
    <div className="flex flex-col p-1 w-[300px] rounded-lg shadow-card cursor-pointer z-30 border border-line bg-surface">
      <div className="flex items-center gap-4 p-2 w-full h-10 bg-hover">
        <Image
          src={"/icons/scepter.png"}
          width={30}
          height={30}
          alt="Aghanim icon"
        />
        <p className="text-fg">Aghanim&apos;s Scepter</p>
      </div>
      <div className="mt-1 p-2 bg-elevated">
        <div className="flex items-center gap-4 pb-2 border-b border-line">
          <Image
            src={img}
            loader={imageLoader}
            width={30}
            height={30}
            alt={dname || "spell icon"}
          />
          <p className="text-fg">{dname}</p>
        </div>
        <p className="mt-2 text-xxs text-fg mb-2 pb-2 border-b border-line">
          {desc}
        </p>
        {attrib.map((attr, i) => {
          return (
            <div
              key={`${dname}_skill_${attr.header}-${i}`}
              className="flex text-xxs text-fg"
            >
              <div>{attr.header}</div>
              &nbsp;
              {Array.isArray(attr.value) ? attr.value.join(" / ") : attr.value}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AghanimPopupDescription;
