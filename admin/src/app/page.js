import DashboardBoxes from "@/app/components/DashboardBoxes";
import ProductsComponent from "@/app/components/Products";
import SalesAndUsersCharts from "@/app/components/SalesAndUserCharts";
import UsersComponent from "@/app/components/Users";

export default function Home() {
  return (
    <div className="p-5">
    <DashboardBoxes />
    
    <div className="py-2">
      <ProductsComponent />
    </div>

      <UsersComponent />

      <SalesAndUsersCharts />
    </div>

  );
}
