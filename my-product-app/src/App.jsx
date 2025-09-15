import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import "./index.css";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Gamer Headset",
    price: 99.00,
    image: "./src/assets/headphonegamer.jpg",
    description: "Essential gaming headphone to improve your performance."
  },
  {
    id: 2,
    name: "Gamer Keyboard",
    price: 119.0,
    image: "./src/assets/keyboardgamer.jpg",
    description: "Essential gaming keyboard to improve your performance."
  }
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setProducts(MOCK_PRODUCTS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now()
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  return (
    <main className="app-container">
      <header>
        <h1>Product Catalog</h1>
      </header>

      <section className="form-section">
        <h2>Add a Product</h2>
        <ProductForm onAddProduct={addProduct} />
      </section>

      <section className="products-section">
        <h2>Products</h2>
        {loading ? (
          <p className="loading">Carregando...</p>
        ) : (
          <div className="grid">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                name={p.name}
                price={p.price}
                image={p.image}
                description={p.description}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
