
import { CartProvider } from "./contexts/CartContext";
import ProductList from "./components/ProductList";
import CartList from "./components/CartList";
import "./app.css";

export default function App() {
  return (
    <main>
      <CartProvider>
        <CartList/>
        <ProductList />
      </CartProvider>
    </main>
  );
}
