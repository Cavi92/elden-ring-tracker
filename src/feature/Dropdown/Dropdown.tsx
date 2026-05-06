import { memo, useCallback, useEffect, useRef, useState } from "react";
import ZoneSteps from "../ZoneSteps";
import DropdownHeader from "./DropdownHeader";
import DropdownSubMenu from "./DropdownSubmenu";

interface Props {
  zoneName: string;
  lastSessionZone: string;
}

function Dropdown({ zoneName, lastSessionZone }: Props) {
  const [isExpand, setIsExpand] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lastSessionZone === zoneName) {
      setIsExpand(true);
      if (ref.current !== null) {
        ref.current.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    }
  }, [zoneName, lastSessionZone, setIsExpand]);

  const handleSubMenu = useCallback(
    function handleSubMenu() {
      if (!isExpand && !isSubMenuOpen) setIsExpand(true);
      setIsSubMenuOpen((prev) => !prev);
    },
    [isExpand, isSubMenuOpen],
  );

  const toggleExpand = () => {
    setIsExpand((prev) => !prev);
  };

  return (
    <div ref={ref}>
      <DropdownHeader
        zoneName={zoneName}
        isExpand={isExpand}
        toggleExpand={toggleExpand}
        toggleSubMenu={handleSubMenu}
      />
      {isSubMenuOpen && (
        <DropdownSubMenu
          zoneName={zoneName}
          toggleSubMenu={handleSubMenu}
          parentRef={ref}
        />
      )}
      {isExpand && <ZoneSteps zoneName={zoneName} />}
    </div>
  );
}

export default memo(Dropdown);
