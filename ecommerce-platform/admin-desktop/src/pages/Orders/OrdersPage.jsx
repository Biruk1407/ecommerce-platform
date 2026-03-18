import OrderTable from '../../components/tables/OrderTable';

const OrdersPage = () => {
  const orders = [
    { id: 1, customer: 'John', total: 100, status: 'Pending' },
    { id: 2, customer: 'Jane', total: 200, status: 'Shipped' },
  ];

  return (
    <div>
      <h1>Orders</h1>
      <OrderTable orders={orders} />
    </div>
  );
};

export default OrdersPage;