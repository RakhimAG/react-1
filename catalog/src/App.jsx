import ProductCard from './ui/ProductCard/ProductCard'
import products from './data/products.json'
import './App.css'

function App() {
  
  const onAddToCart = (product) => alert("Добавили в корзину", product.id);

  const filterMethod = (p) => p.price > 0;

  const mappingMethod = (p) => 
    <ProductCard product =
    {
      {id: p.id, name: p.name, imageUrl: p.imageUrl, price: p.price, inStock: p.inStock}
    }
    onAddToCart={onAddToCart}/>;

  return <div className="products-container">
     {
      products.filter(filterMethod)
      .map(mappingMethod)
     }
  </div>
}

export default App
