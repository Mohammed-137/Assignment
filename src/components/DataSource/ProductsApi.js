
 const fetchProducts = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    // Convert API data to Flipkart/Amazon style
    const ProductsData = data.map((item) => ({
      id: item.id,
      name: item.title,  // rename title → name
      category: item.category,
      rating: item.rating?.rate || 4.5,
      image: item.image,
      price: Math.round(item.price * 80), // Convert USD → INR
    }));

    return ProductsData;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export default fetchProducts