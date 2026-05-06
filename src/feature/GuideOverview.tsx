import Spinner from "../ui/Spinner";
import Dropdown from "./Dropdown/Dropdown";

import { useGuideData } from "../contexts/GuideDataContext";
import { useEffect, useMemo, useState } from "react";
import { STRINGS } from "../constants/strings";
import type { DataByZone } from "../types/global.types";

function GuideOverview() {
  const { zones, guideData, isLoading } = useGuideData();
  const [lastSessionZone, setLastSessionZone] = useState("");

  const memoizedZones = useMemo(() => zones, [zones]);
  const memoizedGuideData = useMemo(() => guideData, [guideData]);

  useEffect(() => {
    const storedString = localStorage.getItem(STRINGS.DATABYZONE);
    const storedValue: DataByZone | null = storedString
      ? (JSON.parse(storedString) as DataByZone)
      : null;
    if (storedValue === null) {
      setLastSessionZone(zones[0]);
    } else {
      setLastSessionZone(
        zones.find((zone) =>
          storedValue[zone].some((step) => step.is_done === false),
        ) || zones[0],
      );
    }
  }, [zones]);

  if (memoizedGuideData.length === 0 || memoizedZones.length === 0 || isLoading)
    return <Spinner />;

  return (
    <div className="mx-auto max-w-3xl">
      {memoizedZones.map((zoneName: string) => (
        <ul key={zoneName}>
          <Dropdown
            zoneName={zoneName}
            lastSessionZone={lastSessionZone}
          ></Dropdown>
        </ul>
      ))}
    </div>
  );
}

export default GuideOverview;
