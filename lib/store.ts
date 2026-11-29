"use client";
import { useSyncExternalStore } from "react";
import { seed } from "./seed";
import type { Data } from "./model";
const key = "mijnwerkenzo.preview.v1";
let raw: string | null | undefined,
  cached: Data = seed;
function get(): Data {
  const value = localStorage.getItem(key);
  if (raw !== value) {
    raw = value;
    try {
      cached = value ? JSON.parse(value) : seed;
    } catch {
      cached = seed;
    }
  }
  return cached;
}
function listen(fn: () => void) {
  window.addEventListener("storage", fn);
  window.addEventListener(key, fn);
  return () => {
    window.removeEventListener("storage", fn);
    window.removeEventListener(key, fn);
  };
}
export const useData = () => useSyncExternalStore(listen, get, () => seed);
export async function change<T>(
  edit: (draft: Data) => T | Promise<T>,
): Promise<T> {
  const save = async () => {
    const draft = structuredClone(get());
    const result = await edit(draft);
    try {
      localStorage.setItem(key, JSON.stringify(draft));
    } catch {
      throw Error(
        "Opslaan lukt niet. Gebruik een kleinere foto of controleer de browseropslag.",
      );
    }
    window.dispatchEvent(new Event(key));
    return result;
  };
  return navigator.locks ? navigator.locks.request(key, save) : save();
}
export const reset = () =>
  change((d) => Object.assign(d, structuredClone(seed)));
