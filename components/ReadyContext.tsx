"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type ReadyState = { ready: boolean; setReady: (v: boolean) => void };

const ReadyContext = createContext<ReadyState>({ ready: true, setReady: () => {} });

export function ReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <ReadyContext.Provider value={{ ready, setReady }}>{children}</ReadyContext.Provider>
  );
}

export function useReady() {
  return useContext(ReadyContext).ready;
}

export function useSetReady() {
  return useContext(ReadyContext).setReady;
}
