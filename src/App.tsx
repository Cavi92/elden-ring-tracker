import { GuideCheckListProvider } from "./contexts/GuideCheckListContext";
import { GuideDataProvider } from "./contexts/GuideDataContext";
import Footer from "./feature/Footer";
import GuideOverview from "./feature/GuideOverview";
import Header from "./feature/Header";

function App() {
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      <GuideDataProvider>
        <GuideCheckListProvider>
          <Header />
          <main className="overflow-auto bg-stone-100">
            <GuideOverview />
            <Footer></Footer>
          </main>
        </GuideCheckListProvider>
      </GuideDataProvider>
    </div>
  );
}

export default App;
