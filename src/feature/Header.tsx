import { useGuideCheckList } from "../contexts/GuideCheckListContext";

function Header() {
  const { guideDataByZone } = useGuideCheckList();
  const progression = Object.values(guideDataByZone).map((steps) =>
    steps.reduce(
      (acc, cur) => {
        return { steps: acc.steps + 1, done: acc.done + Number(cur.is_done) };
      },
      { steps: 0, done: 0 },
    ),
  );
  const progressionPercentage = (
    (progression.reduce((acc, cur) => acc + cur.done / cur.steps, 0) /
      progression.length) *
    100
  ).toFixed(2);

  return (
    <header className="flex justify-between items-center py-5 bg-stone-600 text-stone-50 px-10 ">
      <p>Elden Ring App</p>
      <div className="w-full bg-stone-200 rounded-full h-2.5 mb-4 dark:bg-stone-700 mx-10">
        <div
          className="bg-stone-600 h-2.5 rounded-full dark:bg-stone-300 "
          style={{ width: `${progressionPercentage}%` }}
        ></div>
      </div>
      <p>Elden Ring App</p>
    </header>
  );
}

export default Header;
