const getAllProducts = async () => {
  try {
    const response = await axios.get('https://dummyjson.com/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

const getProductsByCategory = async (category_name) =>{
  try {
    const res = await axios.get(`https://dummyjson.com/products/category/${category_name}`);
    return res.data;
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
}
export { getAllProducts, getProductsByCategory };
