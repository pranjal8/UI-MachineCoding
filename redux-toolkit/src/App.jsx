import products from "./utils/data.json";
import "./App.css";
import Product from "./components/Product";
import Cart from "./Components/Cart";

function App() {
  return (
    <div>
      <Cart/>
      <Product/>
    </div>
    
  );
}

export default App;
