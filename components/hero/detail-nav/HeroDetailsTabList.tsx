"use client";

import HeroBenchmarksTab from "@/components/hero/detail-nav/tabs/HeroBenchmarksTab";
import HeroItemsPopularityTab from "@/components/hero/detail-nav/tabs/HeroItemsPopularityTab";
import HeroMatchesDurationTab from "@/components/hero/detail-nav/tabs/HeroMatchesDurationTab";
import HeroMatchesTab from "@/components/hero/detail-nav/tabs/HeroMatchesTab";
import HeroMatchupsTab from "@/components/hero/detail-nav/tabs/HeroMatchupsTab";
import HeroPlayersTab from "@/components/hero/detail-nav/tabs/HeroPlayersTab";
import HeroRankingTab from "@/components/hero/detail-nav/tabs/HeroRankingTab";
import TabItem from "@/components/ui/tablist/TabItem";
import TabList from "@/components/ui/tablist/TabList";
import { HeroStats } from "@/types/index";

export type HeroDetailsTabList = {
  currentHero: HeroStats;
};

const HeroDetailsTabList = ({ currentHero }: HeroDetailsTabList) => {
  return (
    <TabList activeTabIndex={0}>
      <TabItem label="Items">
        <HeroItemsPopularityTab currentHero={currentHero} />
      </TabItem>
      <TabItem label="Players">
        <HeroPlayersTab currentHero={currentHero} />
      </TabItem>
      <TabItem label="Duration">
        <HeroMatchesDurationTab currentHero={currentHero} />
      </TabItem>
      <TabItem label="Ranking">
        <HeroRankingTab currentHero={currentHero} />
      </TabItem>
      <TabItem label="Matches">
        <HeroMatchesTab currentHero={currentHero} />
      </TabItem>
      <TabItem label="Matchups">
        <HeroMatchupsTab currentHero={currentHero} />
      </TabItem>
      <TabItem label="Benchmarks">
        <HeroBenchmarksTab currentHero={currentHero} />
      </TabItem>
    </TabList>
  );
};

export default HeroDetailsTabList;
