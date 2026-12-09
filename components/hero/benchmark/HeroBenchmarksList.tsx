"use client";

import HeroBenchmarksItem from "@/components/hero/benchmark/HeroBenchmarksItem";
import { HeroBenchmarks } from "@/types/index";

type HeroBenchmarksProps = Pick<HeroBenchmarks, "result">;

const HeroBenchmarksList = ({ result }: HeroBenchmarksProps) => {
  const resultKeys = Object.keys(result) as (keyof typeof result)[];

  return (
    <>
      <h3 className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">Benchmark</span> Data
        from professional matches
      </h3>
      <article className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {resultKeys.map((key) => (
          <HeroBenchmarksItem key={key} name={key} result={result[key]} />
        ))}
      </article>
    </>
  );
};

export default HeroBenchmarksList;
