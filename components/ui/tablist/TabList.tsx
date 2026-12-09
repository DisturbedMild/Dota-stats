"use client";

import React, { ReactElement, useRef, useState } from "react";

import { cn } from "@/common/utils/cn";
import { sanitizeForId } from "@/common/utils/stringUtils";
import TabItem from "@/components/ui/tablist/TabItem";
import { ITabListProps, ITabProps } from "@/components/ui/tablist/types";

/**
 * Underlined tab bar. Scrolls horizontally on small screens and supports
 * arrow-key navigation between tabs.
 */
const TabList: React.FC<ITabListProps> = ({
  activeTabIndex = 0,
  children,
  className,
}: ITabListProps) => {
  const [activeTab, setActiveTab] = useState(activeTabIndex);
  const listRef = useRef<HTMLUListElement>(null);

  const tabs = React.Children.toArray(children).filter(
    (child): child is ReactElement<ITabProps> =>
      React.isValidElement(child) && child.type === TabItem,
  );

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    setActiveTab(next);
    const button = listRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next];
    button?.focus();
    button?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") select(activeTab + 1);
    else if (event.key === "ArrowLeft") select(activeTab - 1);
    else if (event.key === "Home") select(0);
    else if (event.key === "End") select(tabs.length - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div className="tabs">
      <nav className={cn("mb-6 border-b border-line/70", className)}>
        <ul
          ref={listRef}
          className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
        >
          {tabs.map((tab, index) => {
            const selected = activeTab === index;
            return (
              <li key={`tab-${index}`} role="presentation" className="shrink-0">
                <button
                  role="tab"
                  type="button"
                  id={`tab-${sanitizeForId(tab.props.label)}`}
                  aria-controls={`panel-${sanitizeForId(tab.props.label)}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(index)}
                  className={cn(
                    "whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold uppercase tracking-wide transition-colors",
                    selected
                      ? "border-brand text-fg"
                      : "border-transparent text-muted hover:border-line hover:text-fg",
                  )}
                >
                  {tab.props.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      {tabs[activeTab]}
    </div>
  );
};

export default TabList;
