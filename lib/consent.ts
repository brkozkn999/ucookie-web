"use client";

import { useSyncExternalStore } from "react";

export type Category = "functional" | "analytics" | "ads";
export type Choice = Record<Category, boolean>;

const none: Choice = { functional: false, analytics: false, ads: false };
let choice = none;
const listeners = new Set<() => void>();

export const setChoice = (next: Partial<Choice>) => {
  choice = { ...choice, ...next };
  listeners.forEach((notify) => notify());
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

export const useChoice = () => useSyncExternalStore(subscribe, () => choice, () => none);
