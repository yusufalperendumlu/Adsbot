import UsersOverTimeChart from "@/components/charts/UsersOverTimeChart";
import UsersByChannelChart from "@/components/charts/UsersByChannelChart";
import ChannelTable from "@/components/tables/ChannelTable";
import AdsOverview from "@/components/cards/AdsOverview";
import PerformingNetwork from "@/components/cards/PerformingNetwork";

const Dashboard = () => {
  return (
    <div className=" bg-white rounded-lg h-full w-full px-4 py-2 overflow-x-hidden overflow-y-auto">
      <p className="text-lg font-semibold mb-4">
        Traffic acquisition: Session default channel group
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UsersOverTimeChart />
        <UsersByChannelChart />
      </div>
      <div className="w-full mt-20">
        <ChannelTable />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-20">
        <AdsOverview />
        <PerformingNetwork />
      </div>
    </div>
  );
};

export default Dashboard;
