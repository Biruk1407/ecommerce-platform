import ProductTable from '../../components/tables/ProductTable';

const ProductListPage = () => {
  const products = [
    { id: 1, name: 'Product 1', price: 10 },
    { id: 2, name: 'Product 2', price: 20 },
  ];

  return (
    <div>
      <h1>Products</h1>
      <ProductTable products={products} />
    </div>
  );
};

export default ProductListPage;