import { memo, useEffect, useState } from "react";
import { useGuideCheckList } from "../../contexts/GuideCheckListContext";
import type { DataByZone } from "../../types/global.types";
import { useClickOutside } from "../../hooks/useClickOutside";

interface Props {
  zoneName: string;
  parentRef: React.RefObject<HTMLDivElement | null>;
  toggleSubMenu: () => void;
}

const DropdownSubMenu = ({ zoneName, parentRef, toggleSubMenu }: Props) => {
  const { setZone } = useGuideCheckList();
  const [markUnmark, setMarkUnmark] = useState(true);

  function getStorageDataByZone(): DataByZone | null {
    const storedValue = localStorage.getItem("dataByZone");
    return storedValue ? (JSON.parse(storedValue) as DataByZone) : null;
  }

  useClickOutside(parentRef, toggleSubMenu);

  useEffect(() => {
    function CheckMark() {
      const storedParse = getStorageDataByZone();
      return storedParse
        ? storedParse[zoneName].some((step) => step.is_done === false)
        : false;
    }
    setMarkUnmark(CheckMark());
  }, [setMarkUnmark, zoneName]);

  function handleOptions(e: React.MouseEvent) {
    e.stopPropagation();
    setZone(zoneName, markUnmark);
    toggleSubMenu();
  }

  return (
    <div className="relative">
      <div className="absolute right-0 mt-1 w-min-25 text-sm bg-stone-100 border-stone-300 border shadow-lg z-10 rounded-lg">
        <ul className="text-sm text-stone-700 my-1">
          <li className="px-4 py-2 hover:bg-stone-200 cursor-pointer">
            <button onClick={handleOptions}>
              {markUnmark ? "Mark" : "Unmark"} All
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default memo(DropdownSubMenu);
