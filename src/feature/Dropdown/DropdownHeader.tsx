import { memo } from "react";

interface Props {
  zoneName: string;
  isExpand: boolean;
  toggleExpand: () => void;
  toggleSubMenu: () => void;
}

function DropdownHeader({
  zoneName,
  isExpand,
  toggleExpand,
  toggleSubMenu,
}: Props) {
  function handleSubMenu(e: React.MouseEvent) {
    e.stopPropagation();
    toggleSubMenu();
  }
  return (
    <div
      className="flex items-center justify-between rounded-lg font-semibold text-stone-700 border-stone-300 border px-2 py-1 hover:bg-stone-300 text-lg my-2 w-full text-left"
      onClick={toggleExpand}
    >
      <div>
        <span
          className={`inline-block ${isExpand ? "" : "rotate-180"} ml-1 mr-2`}
        >
          v
        </span>
        {zoneName}
      </div>
      <div className="px-2 py-1 text-xl" onClick={handleSubMenu}>
        ⋯
      </div>
    </div>
  );
}

export default memo(DropdownHeader);
