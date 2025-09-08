import { useState, useEffect } from "react"
import Nav from "./assets/components/Nav";
import SearchBar from "./assets/components/SearchBar";
import Filters from "./assets/components/Filters";
import ProductList from "./assets/components/Productlist";
import fetchProducts from "./assets/components/DataSource/ProductsApi";
export default function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [category, setCategory] = useState("")
  const [sortOption, setSortOption] = useState("")
  const [products, setProducts] = useState([])   // store API products
  const [loading, setLoading] = useState(true)   // loading state

  // Fetch products from API
  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data)
      setLoading(false)
    })
  }, [])

  const handleAddToCart = (productName) => {
    console.log(`${productName} added to cart`)
  }

  // Filter by search and category
  let filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (category ? product.category === category : true)
  )

  // Sorting
  if (sortOption === "priceLowHigh") {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortOption === "priceHighLow") {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sortOption === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating)
  }

  return (
    <div>
      <Nav/>
      <div className="p-6">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filters 
          category={category} 
          setCategory={setCategory} 
          sortOption={sortOption} 
          setSortOption={setSortOption} 
        />

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
        )}
      </div>
    </div>
  )
}
