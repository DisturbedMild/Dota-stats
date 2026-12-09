import type { Metadata } from "next";

import AsideMatches from "@/components/matches/AsideMatches";
import MatchLookup from "@/components/matches/MatchLookup";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Matches" };

const MatchesPage = () => (
  <section>
    <PageHeader
      title="Matches"
      description="Open any public match by its ID, or browse recent high-rank games."
    />
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <MatchLookup />
      <AsideMatches />
    </div>
  </section>
);

export default MatchesPage;
