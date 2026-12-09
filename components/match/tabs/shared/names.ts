import abilitiesData from "dotaconstants/build/abilities.json";
import itemsData from "dotaconstants/build/items.json";

const abilities = abilitiesData as unknown as Record<string, { dname?: string }>;
const items = itemsData as unknown as Record<string, { dname?: string; img?: string; id?: number }>;

const humanize = (key: string) =>
  key
    .replace(/^item_/, "")
    .split("_")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(" ");

/** Display name for a damage/ability source key from OpenDota ("null" is a right-click attack). */
export const inflictorName = (key: string): string => {
  if (!key || key === "null") return "Attack";
  const itemKey = key.replace(/^item_/, "");
  return abilities[key]?.dname ?? items[itemKey]?.dname ?? humanize(key);
};

export const itemByKey = (key: string) => {
  const item = items[key];
  return item ? { ...item, key } : undefined;
};
