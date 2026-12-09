"use client";

import HeroItemsList from "@/components/hero/items/HeroItemsList";
import { HeroItemsPopularity } from "@/types/index";

type HeroItemsProps = {
  heroItemsPopularity: HeroItemsPopularity;
};

const PHASE_LABELS: Record<string, string> = {
  start_game_items: "Starting items",
  early_game_items: "Early game",
  mid_game_items: "Mid game",
  late_game_items: "Late game",
};

const HeroItems = ({ heroItemsPopularity }: HeroItemsProps) => {
  const phases = Object.entries(heroItemsPopularity);

  return (
    <div>
      <h3 className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">Popular items</span> · data from professional matches
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {phases.map(([phase, list]) => (
          <section key={phase} className="card">
            <h4 className="card-header text-xxs">{PHASE_LABELS[phase] ?? phase.replaceAll("_", " ")}</h4>
            <div className="p-3">
              <HeroItemsList itemsList={list} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default HeroItems;
