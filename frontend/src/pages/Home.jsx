import PageHeader from "../components/layout/PageHeader";
import { Thread } from "../components/thread.aui";

const Home = () => {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="relative flex shrink-0 items-center justify-center">
        <PageHeader />
      </div>

      <main className="min-h-0 flex-1 overflow-hidden">
        <Thread />
      </main>
    </div>
  );
};

export default Home;
