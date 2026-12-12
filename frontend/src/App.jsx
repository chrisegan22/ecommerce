import './App.css';
import { Column } from "./components/Column";
import { SiteHeader } from './components/SiteHeader';
import { sampleProductsList } from "./assets/sampleProducts";
import { ProductCard } from './components/ProductCard';
import { Row } from './components/Row';
import { useState, useEffect } from "react";


function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");

    return savedCart
      ? JSON.parse(savedCart)
      : [];
  });
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    localStorage.setItem(
      "cartItems",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);
  return (
    <Column>
      <SiteHeader
        cartItems={cartItems}
        setCartItems={setCartItems}
        orders={orders}
        setOrders={setOrders}
      />
      <Row style={{ flexWrap: "wrap" }}>
        {sampleProductsList.map((p) => (
          <ProductCard
            key={p.id + p.title}
            product={p}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        ))}
      </Row>
    </Column>
  );
}

export default App;
