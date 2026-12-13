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
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.total || 0),
    0
  );

  const totalProductsSold = orders.reduce(
    (sum, order) => sum + order.items.length,
    0
  );

  const averageOrderValue =
    totalOrders > 0
      ? totalRevenue / totalOrders
      : 0;

  useEffect(() => {
    const loadOrders = async () => {
      const userEmail = localStorage.getItem("email");

      const response = await fetch(
        `http://172.160.229.66:8080/api/orders?email=${userEmail}`
      );

      const data = await response.json();

      setOrders(data);
    };

    loadOrders();
  }, []);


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

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          margin: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            padding: "20px",
            minWidth: "180px",
            border: "1px solid lightgray",
            borderRadius: "8px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "24px" }}>📦</div>
            <div>Total Orders</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {totalOrders}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "20px",
            minWidth: "180px",
            border: "1px solid lightgray",
            borderRadius: "8px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "24px" }}>💰</div>
            <div>Total Revenue</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {
                new Intl.NumberFormat("nl-NL", {
                  style: "currency",
                  currency: "EUR",
                }).format(totalRevenue)
              }
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "20px",
            minWidth: "180px",
            border: "1px solid lightgray",
            borderRadius: "8px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "24px" }}>🏆</div>
            <div>Products Sold</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {totalProductsSold}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "20px",
          minWidth: "180px",
          border: "1px solid lightgray",
          borderRadius: "8px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px" }}>📈</div>
          <div>Average Order Value</div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              marginTop: "10px",
            }}
          >
            {
              new Intl.NumberFormat("nl-NL", {
                style: "currency",
                currency: "EUR",
              }).format(averageOrderValue)
            }
          </div>
        </div>
      </div>

      <input
        type="text"
        placeholder="🔍 Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          margin: "20px",
          width: "300px",
          borderRadius: "5px",
        }}
      />

      <Row style={{ gap: "10px", margin: "0 20px 20px 20px" }}>
        {["All", "Accessories", "Stationery", "Books", "Electronics"].map(
          (category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                backgroundColor:
                  selectedCategory === category
                    ? "#4CAF50"
                    : "#333",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {category}
            </button>
          )
        )}
      </Row>

      <Row style={{ flexWrap: "wrap" }}>
        {sampleProductsList
          .filter((p) =>
            p.title
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
          )
          .filter(
            (p) =>
              selectedCategory === "All" ||
              p.category === selectedCategory
          )
          .map((p) => (
            <ProductCard
              key={p.id + p.title}
              product={p}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          ))}

      </Row>
      <Column>
        <h2>📋 Order History</h2>

        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          orders.map((order, index) => (
            <details
              key={index}
              style={{
                border: "1px solid lightgray",
                padding: "10px",
                margin: "10px",
              }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Order #{index + 1} - {
                  new Date(
                    order.createdAt || order.date
                  ).toLocaleDateString("nl-NL")
                } - {
                  new Intl.NumberFormat("nl-NL", {
                    style: "currency",
                    currency: "EUR",
                  }).format(order.total || 0)
                }
              </summary>

              <p>
                {new Date(
                  order.createdAt || order.date
                ).toLocaleString()}
              </p>

              {order.items.map((item, itemIndex) => (
                <p key={itemIndex}>
                  {item.title} - {" "}
                  {new Intl.NumberFormat("nl-NL", {
                    style: "currency",
                    currency: "EUR",
                  }).format(item.price)}
                </p>
              ))}

              <p>
                <strong>
                  Total: {
                    new Intl.NumberFormat("nl-NL", {
                      style: "currency",
                      currency: "EUR",
                    }).format(order.total || 0)
                  }
                </strong>
              </p>
            </details>
          ))
        )}
      </Column>
      <footer
        style={{
          marginTop: "40px",
          padding: "20px",
          textAlign: "center",
          color: "#aaa",
          fontSize: "14px",
        }}
      >
        Built with React • Express • MongoDB Atlas • Azure • Terraform
      </footer>
    </Column>
  );
}

export default App;
