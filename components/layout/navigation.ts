export type NavItem = {
  href: string;
  label: string;
  description: string;
  soon?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/heroes", label: "Heroes", description: "Stats, matchups and builds for every hero" },
  { href: "/items", label: "Items", description: "Shop items, abilities and recipes" },
  { href: "/teams", label: "Teams", description: "Pro team rankings by Elo" },
  { href: "/matches", label: "Matches", description: "Look up any match by ID" },
  { href: "/players", label: "Players", description: "Player profiles", soon: true },
];

export const isActivePath = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);
