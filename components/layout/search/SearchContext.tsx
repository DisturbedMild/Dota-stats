"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

import CommandPalette from "./CommandPalette";

type SearchContextValue = {
  open: () => void;
  close: () => void;
};

const SearchContext = createContext<SearchContextValue>({
  open: () => {},
  close: () => {},
});

export const useSearch = () => useContext(SearchContext);

/** Provides the global search palette and its Ctrl/⌘ + K shortcut. */
export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((value) => !value);
        return;
      }
      // "/" opens search unless the user is typing somewhere.
      const target = event.target as HTMLElement | null;
      const typing =
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setIsOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SearchContext.Provider value={{ open, close }}>
      {children}
      {isOpen && <CommandPalette onClose={close} />}
    </SearchContext.Provider>
  );
};
