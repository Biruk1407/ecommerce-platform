import API_BASE from './api';

const productService = {
  getProducts: async () => {
    const response = await fetch(`${API_BASE}/products`);
    return response.json();
  },
  getProduct: async (id) => {
    const response = await fetch(`${API_BASE}/products/${id}`);
    return response.json();
  },
};

export default productService;