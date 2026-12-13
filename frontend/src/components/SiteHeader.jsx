import { Column } from "./Column";
import { LogIn } from "./LogIn";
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
            <div
                style={{
                    textAlign: "center",
                    marginBottom: "20px",
                }}
            >
                <h1
                    style={{
                        marginBottom: "5px",
                    }}
                >
                    Ecommerce App
                </h1>

                <p
                    style={{
                        color: "#aaa",
                        margin: 0,
                        fontSize: "16px",
                    }}
                >
                    Full-Stack MERN + Azure Portfolio Project
                </p>
            </div>

            <Row
                style={{
                    justifyContent: "center",
                    gap: "10px",
                }}
            >
                <button
                    disabled={!token}
                    onClick={() => setShowCart(!showCart)}
                >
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

            {
                orderPlaced && (
                    <h3 style={{ color: "#4CAF50", textAlign: "center" }}>
                        ✅ Thank you for your order!
                    </h3>
                )
            }

            {
                showCart && (
                    <Cart
                        cartItems={cartItems}
                        setCartItems={setCartItems}
                        setOrderPlaced={setOrderPlaced}
                        setShowCart={setShowCart}
                        orders={orders}
                        setOrders={setOrders}
                    />
                )
            }
        </Column >
    );
};

