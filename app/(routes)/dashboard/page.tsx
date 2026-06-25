import HistoryList from "./_components/HistoryList";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Dashboard</h2>
        <Button>+Consult with Doctor</Button>
      </div>
      <HistoryList />
    </div>
  );
}
