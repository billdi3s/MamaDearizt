import React, { createContext, useContext, useMemo } from "react";
import { MOCK_EVENTS } from "@/data/mockEvents";
import { ScheduleEvent } from "@/types";

/**
 * Schedule store. Read-only for MVP — edits on the schedule are
 * "mocked" per the Manager requirement (the spec says mock edit).
 * Keeping this as a provider lets us swap in a real backend later
 * without touching the screens.
 */
interface ScheduleContextValue {
  events: ScheduleEvent[];
}

const ScheduleContext = createContext<ScheduleContextValue | undefined>(
  undefined,
);

export const ScheduleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useMemo<ScheduleContextValue>(
    () => ({ events: MOCK_EVENTS }),
    [],
  );

  return (
    <ScheduleContext.Provider value={value}>
      {children}
    </ScheduleContext.Provider>
  );
};

export const useSchedule = (): ScheduleContextValue => {
  const ctx = useContext(ScheduleContext);
  if (!ctx)
    throw new Error("useSchedule must be used inside <ScheduleProvider>");
  return ctx;
};
