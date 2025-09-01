import "./App.css";
import ProductCard from "./components/Products/ProductCard/ProductCard";
import { products } from "./products";

function App() {
  return (
    <div className="app-container">
      {products.map((p) => (
        <ProductCard key={p.id} image={p.image} name={p.name} price={p.price} />
      ))}
    </div>
  );
}

export default App;
