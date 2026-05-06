import type { Step } from "../types/global.types";
import Checkbox from "../ui/Checkbox";
import { memo } from "react";
import { useGuideData } from "../contexts/GuideDataContext";

interface Props {
  zoneName: string;
}

function ZoneSteps({ zoneName }: Props) {
  const { dataByZone } = useGuideData();

  return (
    <ul className="my-1.5 mx-6">
      {dataByZone[zoneName].map((step: Step, index: number) => (
        <li key={index} className="ml-2">
          <Checkbox step_id={step.step_id} zoneName={zoneName}>
            {step.description}
          </Checkbox>
        </li>
      ))}
    </ul>
  );
}

export default memo(ZoneSteps);
