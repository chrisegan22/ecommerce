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
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);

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
      <Column>
        <h2>Order History</h2>

        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              style={{
                border: "1px solid lightgray",
                padding: "10px",
                margin: "10px",
              }}
            >
              <h4>Order #{index + 1}</h4>

              <p>{order.date}</p>

              {order.items.map((item, itemIndex) => (
                <p key={itemIndex}>
                  {item.title} - {" "}
                  {new Intl.NumberFormat("nl-NL", {
                    style: "currency",
                    currency: "EUR",
                  }).format(item.price)}
                </p>
              ))}
            </div>
          ))
        )}
      </Column>
    </Column>
  );
}

export default App;
