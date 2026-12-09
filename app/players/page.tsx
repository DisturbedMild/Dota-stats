import type { Metadata } from "next";
import Link from "next/link";

import EmptyState from "@/components/ui/feedback/EmptyState";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Players" };

const PlayersPage = () => (
  <section>
    <PageHeader title="Players" />
    <EmptyState
      title="Player profiles are coming soon"
      message="Search and profile pages for players are on the roadmap. Meanwhile, see top players for each hero on the hero pages."
    >
      <Link href="/heroes" className="btn-primary mt-4">
        Browse heroes
      </Link>
    </EmptyState>
  </section>
);

export default PlayersPage;
