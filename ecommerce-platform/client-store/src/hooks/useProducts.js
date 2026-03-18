import { useState, useEffect } from 'react';

const useProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products
    setProducts([]);
  }, []);

  return { products };
};

export default useProducts;