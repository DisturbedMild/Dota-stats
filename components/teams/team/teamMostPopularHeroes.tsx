import { ITeamMostPopularHero } from "@/common/types";
import TeamMostPopularHero from "@/components/teams/team/TeamMostPopularHero";

interface TeamMostPopularHeroesProps {
  heroes?: ITeamMostPopularHero[];
}

const TeamMostPopularHeroes = ({ heroes }: TeamMostPopularHeroesProps) => (
  <section className="card overflow-hidden">
    <h2 className="card-header">Most played heroes</h2>
    <div className="table-head grid grid-cols-[minmax(0,1fr)_4rem_4.5rem] gap-3 px-4 py-2">
      <span>Hero</span>
      <span className="text-right">Games</span>
      <span className="text-right">Win %</span>
    </div>
    {heroes?.slice(0, 10).map((hero) => <TeamMostPopularHero key={hero.hero_id} {...hero} />)}
  </section>
);

export default TeamMostPopularHeroes;
