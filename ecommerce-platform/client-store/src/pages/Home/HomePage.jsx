import { useEffect } from 'react';
import useProducts from '../../hooks/useProducts';
import ProductGrid from '../../components/product/ProductGrid';

const HomePage = () => {
  const { products, setProducts } = useProducts();

  useEffect(() => {
    // Load sample products
    const sampleProducts = [
      { id: 1, name: 'Product 1', price: 10, image: '/placeholder.jpg' },
      { id: 2, name: 'Product 2', price: 20, image: '/placeholder.jpg' },
      { id: 3, name: 'Product 3', price: 30, image: '/placeholder.jpg' },
    ];
    setProducts(sampleProducts);
  }, [setProducts]);

  return (
    <div>
      <h1>Welcome to E-commerce</h1>
      <ProductGrid products={products} />
    </div>
  );
};

export default HomePage;