import { type ChangeEvent } from "react";
import { Boldify } from "../hooks/Boldify";
import { useGuideCheckList } from "../contexts/GuideCheckListContext";

interface CheckboxProps {
  children: string;
  zoneName: string;
  step_id: string;
}

function Checkbox({ children, zoneName, step_id }: CheckboxProps) {
  const { getStep, setStep } = useGuideCheckList();
  const checked = Boolean(getStep(zoneName, step_id));

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setStep(zoneName, step_id, e.target.checked);
  }

  return (
    <div className="flex gap-2 items-start">
      <input
        type="checkbox"
        name="hint"
        id={`${step_id}`}
        checked={checked}
        onChange={handleChange}
        className="mt-1.5 accent-stone-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500"
      />
      <label
        htmlFor={`${step_id}`}
        className={`text-stone-700 text-sm ${checked ? "line-through" : ""}`}
      >
        {Boldify(children)}
      </label>
    </div>
  );
}

export default Checkbox;
