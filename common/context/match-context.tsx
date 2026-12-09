"use client";

import React, { createContext, useContext } from "react";
import { useParams } from "next/navigation";

import { useMatchRequest } from "@/common/api";
import { FullMatchInfo } from "@/common/types";

export const MatchContext = createContext<FullMatchInfo | undefined>(undefined);

export const MatchContextProvider = ({ children }: React.PropsWithChildren) => {
  const { matchId } = useParams<{ matchId: string }>();
  const { isLoading, data, error } = useMatchRequest(matchId);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong</p>;

  return <MatchContext.Provider value={data}>{children}</MatchContext.Provider>;
};

export const useMatch = () => {
  const data = useContext(MatchContext);

  if (!data) {
    throw new Error(`Can't use useContext`);
  }

  return data;
};
