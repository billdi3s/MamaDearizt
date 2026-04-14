import React, { createContext, useContext, useMemo, useState } from "react";
import { MOCK_DRINKS } from "@/data/mockDrinks";
import { Drink } from "@/types";

/**
 * Drink Bible store. Holds the seed recipes and accepts new freeform
 * entries from the "Add New Drink" form. No persistence — state lives
 * in memory until the app reloads.
 */
interface DrinksContextValue {
  drinks: Drink[];
  addDrink: (input: Omit<Drink, "id">) => void;
}

const DrinksContext = createContext<DrinksContextValue | undefined>(undefined);

export const DrinksProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [drinks, setDrinks] = useState<Drink[]>(MOCK_DRINKS);

  const value = useMemo<DrinksContextValue>(
    () => ({
      drinks,
      addDrink: (input) => {
        // Prepend so the freshly-added recipe shows up at the top.
        const next: Drink = { id: `dr-${Date.now()}`, ...input };
        setDrinks((prev) => [next, ...prev]);
      },
    }),
    [drinks],
  );

  return (
    <DrinksContext.Provider value={value}>{children}</DrinksContext.Provider>
  );
};

export const useDrinks = (): DrinksContextValue => {
  const ctx = useContext(DrinksContext);
  if (!ctx) throw new Error("useDrinks must be used inside <DrinksProvider>");
  return ctx;
};
