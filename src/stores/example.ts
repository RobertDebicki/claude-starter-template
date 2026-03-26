/**
 * Example Zustand store — replace with your own.
 *
 * Convention:
 * - One store per domain (not one global store)
 * - Keep only client-side UI state here
 * - Server data stays in TanStack Query / Server Components
 */

import { create } from "zustand";
import { devtools } from "zustand/middleware";

type ExampleState = {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export const useExampleStore = create<ExampleState>()(
  devtools(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
    }),
    { name: "ExampleStore" },
  ),
);
