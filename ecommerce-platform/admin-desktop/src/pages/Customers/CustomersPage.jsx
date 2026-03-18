import CustomerTable from '../../components/tables/CustomerTable';

const CustomersPage = () => {
  const customers = [
    { id: 1, name: 'John', email: 'john@example.com', orders: 5 },
    { id: 2, name: 'Jane', email: 'jane@example.com', orders: 3 },
  ];

  return (
    <div>
      <h1>Customers</h1>
      <CustomerTable customers={customers} />
    </div>
  );
};

export default CustomersPage;