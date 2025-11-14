import { FiUsers, FiShoppingBag, FiDollarSign, FiTrendingUp } from "react-icons/fi";
import StatsCard from "./StatsCard";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

      <StatsCard
        title="Users"
        value="1,240"
        icon={<FiUsers />}
        color="bg-blue-500"
      />

      <StatsCard
        title="Orders"
        value="320"
        icon={<FiShoppingBag />}
        color="bg-purple-500"
      />

      <StatsCard
        title="Revenue"
        value="$12,400"
        icon={<FiDollarSign />}
        color="bg-green-500"
      />

      <StatsCard
        title="Growth"
        value="+12%"
        icon={<FiTrendingUp />}
        color="bg-red-500"
      />
    </div>
  );
}
