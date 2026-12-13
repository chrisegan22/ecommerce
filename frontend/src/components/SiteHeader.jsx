import { Column } from "./Column";
import { LogIn } from "./Login";
import { Row } from "./Row";
import { SignUp } from "./SignUp";
import { useState } from "react";
import { Cart } from "./Cart";

export const SiteHeader = ({
    cartItems,
    setCartItems,
    orders,
    setOrders,
}) => {
    const token = localStorage.getItem("token");
    const firstName = localStorage.getItem("firstName");
    const [showCart, setShowCart] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);

    return (
        <Column>
            <Row>
                <h1>Ecommerce App</h1>

                <Row>
                    <button onClick={() => setShowCart(!showCart)}>
                        🛒 {cartItems.length}
                    </button>

                    {token ? (
                        <>
                            <button
                                disabled
                                style={{ color: "white" }}
                            >
                                👋 Welcome {firstName}
                            </button>

                            <button
                                onClick={() => {
                                    localStorage.removeItem("token");
                                    localStorage.removeItem("firstName");
                                    window.location.reload();
                                }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <SignUp />
                            <LogIn />
                        </>
                    )}
                </Row>
            </Row>

            {orderPlaced && (
                <h3 style={{ color: "#4CAF50", textAlign: "center" }}>
                    ✅ Thank you for your order!
                </h3>
            )}

            {showCart && (
                <Cart
                    cartItems={cartItems}
                    setCartItems={setCartItems}
                    setOrderPlaced={setOrderPlaced}
                    setShowCart={setShowCart}
                    orders={orders}
                    setOrders={setOrders}
                />
            )}
        </Column>
    );
};

