import SalesChart from '../components/charts/SalesChart';
import RevenueChart from '../components/charts/RevenueChart';

const DashboardPage = () => {
  const salesData = [
    { name: 'Jan', sales: 400 },
    { name: 'Feb', sales: 300 },
    { name: 'Mar', sales: 500 },
  ];

  const revenueData = [
    { name: 'Jan', revenue: 2400 },
    { name: 'Feb', revenue: 1398 },
    { name: 'Mar', revenue: 9800 },
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <SalesChart data={salesData} />
      <RevenueChart data={revenueData} />
    </div>
  );
};

export default DashboardPage;