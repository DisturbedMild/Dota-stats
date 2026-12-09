"use client";

import { HeroStats } from "@/types/index";

type HeroDetailsProps = {
  currentHero: HeroStats;
};

const calcBaseDamage = (attr: string, str: number, int: number, agi: number) => {
  if (attr === "all") return (str + int + agi) * 0.7;
  if (attr === "int") return int;
  if (attr === "str") return str;
  if (attr === "agi") return agi;
  return 0;
};

type Stat = { label: string; value: React.ReactNode };

const StatGroup = ({ title, stats }: { title: string; stats: Stat[] }) => (
  <section className="card overflow-hidden">
    <h3 className="card-header text-xxs">{title}</h3>
    <dl className="divide-y divide-line/50">
      {stats.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between px-4 py-2.5 text-sm">
          <dt className="text-muted">{label}</dt>
          <dd className="font-semibold tabular-nums text-fg">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const HeroDetails = ({ currentHero: hero }: HeroDetailsProps) => {
  if (!hero) return null;

  const baseAttack = calcBaseDamage(hero.primary_attr, hero.base_str, hero.base_int, hero.base_agi);

  const groups: { title: string; stats: Stat[] }[] = [
    {
      title: "Attack",
      stats: [
        {
          label: "Damage",
          value: `${(baseAttack + hero.base_attack_min).toFixed(0)}–${(baseAttack + hero.base_attack_max).toFixed(0)}`,
        },
        { label: "Attack range", value: hero.attack_range },
        { label: "Attack time", value: hero.base_attack_time },
        { label: "Projectile speed", value: hero.projectile_speed || "Instant" },
      ],
    },
    {
      title: "Survival",
      stats: [
        { label: "Health", value: hero.base_health + hero.base_str * 22 },
        { label: "Health regen", value: (hero.base_health_regen + hero.base_str * 0.09).toFixed(1) },
        { label: "Mana", value: hero.base_mana + hero.base_int * 12 },
        { label: "Mana regen", value: (hero.base_mana_regen + hero.base_int * 0.05).toFixed(1) },
      ],
    },
    {
      title: "Defense",
      stats: [
        { label: "Armor", value: (hero.base_armor + hero.base_agi * 0.167).toFixed(1) },
        { label: "Magic resistance", value: `${hero.base_mr + hero.base_int * 0.1}%` },
      ],
    },
    {
      title: "Mobility",
      stats: [
        { label: "Move speed", value: hero.move_speed },
        { label: "Turn rate", value: hero.turn_rate ?? "—" },
        { label: "Legs", value: hero.legs },
        { label: "Captains Mode", value: hero.cm_enabled ? "Yes" : "No" },
      ],
    },
  ];

  return (
    <div className="my-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {groups.map((group) => (
        <StatGroup key={group.title} {...group} />
      ))}
    </div>
  );
};

export default HeroDetails;
