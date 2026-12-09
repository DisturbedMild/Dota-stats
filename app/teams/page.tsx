import type { Metadata } from "next";

import TeamsTable from "@/components/teams/TeamsTable";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Teams" };

const TeamsPage = () => (
  <section>
    <PageHeader
      title="Teams"
      description="Professional teams ranked by Elo rating, from OpenDota."
    />
    <TeamsTable />
  </section>
);

export default TeamsPage;
