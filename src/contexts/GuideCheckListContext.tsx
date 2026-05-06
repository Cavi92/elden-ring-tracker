import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import type { DataByZone, Step } from "../types/global.types";

type GuideContextType = {
  guideDataByZone: DataByZone;
  getStep: (zone_name: string, step_id: string) => boolean;
  setStep: (zone_name: string, step_id: string, checked: boolean) => void;
  setZone: (zone_name: string, value: boolean) => void;
};

const GuideCheckListContext = createContext<GuideContextType | undefined>(
  undefined,
);

type GuideProviderProps = {
  children: ReactNode;
};

function GuideCheckListProvider({ children }: GuideProviderProps) {
  const [guideDataByZone, setGuideDataByZone] =
    useLocalStorageState<DataByZone>("dataByZone", {});

  const getStep = (zone_name: string, step_id: string): boolean => {
    return Boolean(
      guideDataByZone[zone_name]?.find((step: Step) => step.step_id === step_id)
        ?.is_done,
    );
  };

  const setStep = (zone_name: string, step_id: string, checked: boolean) => {
    const stepsUpdate = guideDataByZone[zone_name].map((step: Step) =>
      step.step_id === step_id ? { ...step, is_done: checked } : step,
    );
    const zoneUpdate = { [zone_name]: stepsUpdate };
    setGuideDataByZone({ ...guideDataByZone, ...zoneUpdate });
  };

  const setZone = (zone_name: string, value: boolean) => {
    const stepsUpdate = guideDataByZone[zone_name].map((step: Step) => {
      return { ...step, is_done: value };
    });
    const zoneUpdate = { [zone_name]: stepsUpdate };
    setGuideDataByZone({ ...guideDataByZone, ...zoneUpdate });
  };

  return (
    <GuideCheckListContext.Provider
      value={{ guideDataByZone, getStep, setStep, setZone }}
    >
      {children}
    </GuideCheckListContext.Provider>
  );
}

function useGuideCheckList(): GuideContextType {
  const context = useContext(GuideCheckListContext);
  if (!context) {
    throw new Error(
      "useGuideCheckList must be used within a GuideCheckListProvider",
    );
  }
  return context;
}

export { GuideCheckListProvider, useGuideCheckList };
