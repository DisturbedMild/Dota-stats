import MatchBenchmarksTab from "@/components/match/tabs/benchmarks/MatchBenchmarksTab";
import MatchChatTab from "@/components/match/tabs/chat/MatchChatTab";
import MatchCombatTab from "@/components/match/tabs/combat/MatchCombatTab";
import MatchDraftTab from "@/components/match/tabs/draft/MatchDraftTab";
import MatchFarmTab from "@/components/match/tabs/farm/MatchFarmTab";
import MatchGraphsTab from "@/components/match/tabs/graphs/MatchGraphsTab";
import MatchItemsTab from "@/components/match/tabs/items/MatchItemsTab";
import MatchLaningTab from "@/components/match/tabs/laning/MatchLaningTab";
import MatchObjectivesTab from "@/components/match/tabs/objectives/MatchObjectivesTab";
import MatchOverviewTab from "@/components/match/tabs/overview/MatchOverviewTab";
import MatchPerformanceTab from "@/components/match/tabs/performance/MatchPerformanceTab";
import MatchVisionTab from "@/components/match/tabs/vision/MatchVisionTab";
import TabItem from "@/components/ui/tablist/TabItem";
import TabList from "@/components/ui/tablist/TabList";

const MatchTabList = () => {
  return (
    <TabList activeTabIndex={0} className="mt-20 mb-10 border-b border-white/30 overflow-x-auto">
      <TabItem label="overview">
        <MatchOverviewTab />
      </TabItem>
      <TabItem label="benchmarks">
        <MatchBenchmarksTab />
      </TabItem>
      <TabItem label="draft">
        <MatchDraftTab />
      </TabItem>
      <TabItem label="performance">
        <MatchPerformanceTab />
      </TabItem>
      <TabItem label="laning">
        <MatchLaningTab />
      </TabItem>
      <TabItem label="combat">
        <MatchCombatTab />
      </TabItem>
      <TabItem label="farm">
        <MatchFarmTab />
      </TabItem>
      <TabItem label="items">
        <MatchItemsTab />
      </TabItem>
      <TabItem label="graphs">
        <MatchGraphsTab />
      </TabItem>
      <TabItem label="vision">
        <MatchVisionTab />
      </TabItem>
      <TabItem label="objectives">
        <MatchObjectivesTab />
      </TabItem>
      <TabItem label="chat">
        <MatchChatTab />
      </TabItem>
    </TabList>
  );
};

export default MatchTabList;
