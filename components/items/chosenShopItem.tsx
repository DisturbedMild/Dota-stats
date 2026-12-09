"use client";

import { useContext } from "react";
import Image from "next/image";
import { ImageLoaderProps } from "next/image";

import { ItemsContext } from "@/common/context/items-context";
import ChoseShopItemComponents from "@/components/items/chosenShopItemComponents";
import { steamLoader } from "@/common/utils/images";


const ChosenShopItem = () => {
  const { currentActiveItem } = useContext(ItemsContext);

  if (currentActiveItem === null)
    return (
      <div className="card flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
        <p className="font-display text-lg font-semibold text-fg">Pick an item</p>
        <p className="text-sm text-muted">
          Select any item to see its stats, abilities and build path.
        </p>
      </div>
    );

  return (
    <div className="card animate-fade overflow-hidden">
      <div className="flex items-center gap-4 border-b border-line/70 p-4">
        <Image
          src={currentActiveItem.img}
          alt={currentActiveItem.dname}
          loader={steamLoader}
          width={66}
          height={48}
          loading="lazy"
          className="rounded border border-line"
        />
        <div className="flex min-w-0 flex-col">
          <span className="font-display text-lg font-semibold leading-tight">
            {currentActiveItem.dname}
          </span>
          <span className="flex items-center gap-1 text-xls text-gold">
            <Image
              src="/icons/gold.png"
              alt="gold"
              width={17}
              height={12}
              className="h-fit"
            />
            <span>{currentActiveItem.cost}</span>
          </span>
        </div>
      </div>
      <div
        className={`flex flex-col gap-0.5 px-4 py-3 text-xls text-muted ${
          (currentActiveItem.behavior ||
            currentActiveItem.dmg_type ||
            currentActiveItem.bkbpierce) &&
          "border-b border-line/70"
        }`}
      >
        {currentActiveItem.behavior && (
          <div>
            <span className="uppercase text-xls">Target: </span>
            {typeof currentActiveItem.behavior === "string" && (
              <span>{currentActiveItem.behavior}</span>
            )}
            {Array.isArray(currentActiveItem.behavior) &&
              currentActiveItem.behavior.map((behavior) => (
                <span key={behavior}> {behavior} </span>
              ))}
          </div>
        )}
        {currentActiveItem.dmg_type && (
          <div>
            <span>DAMAGE TYPE: </span>
            <span
              className={`${
                currentActiveItem.dmg_type === "Physical"
                  ? "text-loss"
                  : currentActiveItem.dmg_type === "Magical"
                    ? "text-link"
                    : "text-gold"
              }`}
            >
              {currentActiveItem.dmg_type}
            </span>
          </div>
        )}
        {currentActiveItem.bkbpierce &&
          currentActiveItem.bkbpierce === "Yes" && (
            <div>
              <span>PIERCES DEBUFF IMMUNITY: </span>
              <span className="text-win">
                {currentActiveItem.bkbpierce}
              </span>
            </div>
          )}
        {currentActiveItem.dispellable &&
          currentActiveItem.dispellable !== "No" && (
            <div>
              <span>DISPELLABLE: </span>
              <span
                className={`${currentActiveItem.dispellable === "Yes" ? "text-win" : "text-loss"}`}
              >
                {currentActiveItem.dispellable}
              </span>
            </div>
          )}
      </div>
      <div className="px-4 py-3">
        <div className="flex flex-col">
          {currentActiveItem?.attrib.map(
            (attr) =>
              attr.display && (
                <span key={attr.key} className="text-xls py-px text-fg">
                  {attr.display?.replace("{value}", attr.value)}
                </span>
              ),
          )}
        </div>
        {currentActiveItem?.abilities?.map((ability) => {
          if (ability.type === "active") {
            return (
              <div className="mt-2" key={ability.title}>
                <div className="flex justify-between items-center rounded-t px-2 py-1 text-xls font-semibold text-win bg-win/10">
                  <span>Use: {ability.title}</span>
                  <div className="inline-flex gap-2">
                    {currentActiveItem?.mc && (
                      <div className="flex items-center gap-1 text-xs">
                        <div className="bg-blue-500 w-3 h-3 rounded border-line" />
                        <span>{currentActiveItem.mc}</span>
                      </div>
                    )}
                    {currentActiveItem?.cd && (
                      <div className="flex items-center gap-1 text-xs">
                        <Image
                          src="/icons/ability_cooldown.png"
                          alt={"Ability cooldown"}
                          width={14}
                          height={14}
                          className="h-fit"
                        />
                        <span>{currentActiveItem.cd}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="rounded-b px-2 py-1.5 text-xs text-muted bg-win/5">
                  {ability.description}
                </div>
              </div>
            );
          }

          return (
            <div className="my-2" key={ability.title}>
              <div className="flex justify-between items-center rounded-t px-2 py-1 text-xls font-semibold text-link bg-link/10">
                <span>Passive: {ability.title}</span>
                <div className="inline-flex gap-2">
                  {currentActiveItem?.mc && (
                    <div className="flex items-center gap-1 text-xs">
                      <div className="bg-blue-500 w-3 h-3 rounded border-line" />
                      <span>{currentActiveItem.mc}</span>
                    </div>
                  )}
                  {currentActiveItem?.cd && (
                    <div className="flex items-center gap-1 text-xs">
                      <Image
                        src="/icons/ability_cooldown.png"
                        alt={"Ability cooldown"}
                        width={14}
                        height={14}
                        className="h-fit"
                      />
                      <span>{currentActiveItem.cd}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="rounded-b px-2 py-1.5 text-xs text-muted bg-link/5">
                {ability.description}
              </div>
            </div>
          );
        })}
        {currentActiveItem.hint?.length > 0 && (
          <div className="flex flex-col my-2 rounded px-2 py-1.5 bg-base/60 text-subtle text-xls">
            {currentActiveItem.hint.map((hint) => (
              <div key={hint}>{hint}</div>
            ))}
          </div>
        )}
        {currentActiveItem.lore && (
          <div className="my-2 rounded px-2 py-1.5 bg-base/60 text-subtle text-xls italic">
            {currentActiveItem.lore}
          </div>
        )}
      </div>
      {currentActiveItem.created && (
        <ChoseShopItemComponents
          img={currentActiveItem.img}
          components={currentActiveItem.components}
          dname={currentActiveItem.dname}
        />
      )}
    </div>
  );
};

export default ChosenShopItem;
