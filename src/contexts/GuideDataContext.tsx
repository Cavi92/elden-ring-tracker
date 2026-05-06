import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { DataByZone, Zone } from "../types/global.types";
import guideDataJson from "../data/guide-data.json";

type State = {
  zones: string[];
  guideData: Zone[];
  dataByZone: DataByZone;
  isLoading: boolean;
};

type Props = {
  children: ReactNode;
};

type GuideDataContextType = State;

const GuideDataContext = createContext<GuideDataContextType | undefined>(
  undefined,
);

function buildDataStructures(data: Zone[]) {
  const zones = data.map((zone) => zone.zone_name);
  const dataByZone = data.reduce((acc: DataByZone, cur: Zone) => {
    return { ...acc, [cur.zone_name]: cur.steps };
  }, {});
  return { zones, dataByZone };
}

function syncLocalStorage(zones: string[], dataByZone: DataByZone) {
  const storedString = localStorage.getItem("dataByZone");
  const storedValue: DataByZone | null = storedString
    ? (JSON.parse(storedString) as DataByZone)
    : null;

  if (storedValue === null) {
    localStorage.setItem("dataByZone", JSON.stringify(dataByZone));
    return;
  }

  if (Object.keys(storedValue).length !== zones.length) {
    localStorage.setItem("dataByZone", JSON.stringify(dataByZone));
    return;
  }

  if (Object.keys(storedValue).some((val, index) => val !== zones[index])) {
    localStorage.setItem("dataByZone", JSON.stringify(dataByZone));
    return;
  }
}

function GuideDataProvider({ children }: Props) {
  const data = guideDataJson as Zone[];
  const { zones: initialZones, dataByZone: initialDataByZone } =
    buildDataStructures(data);

  const [zones] = useState<string[]>(initialZones);
  const [guideData] = useState<Zone[]>(data);
  const [dataByZone] = useState<DataByZone>(initialDataByZone);
  const isLoading = false;

  useEffect(() => {
    syncLocalStorage(zones, dataByZone);
  }, [zones, dataByZone]);

  return (
    <GuideDataContext.Provider
      value={{ zones, guideData, dataByZone, isLoading }}
    >
      {children}
    </GuideDataContext.Provider>
  );
}

function useGuideData(): GuideDataContextType {
  const context = useContext(GuideDataContext);
  if (!context) {
    throw new Error("useGuideData must be used within a GuideDataProvider");
  }
  return context;
}

export { GuideDataProvider, useGuideData };
