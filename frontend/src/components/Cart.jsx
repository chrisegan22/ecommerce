export const Cart = ({
    cartItems,
    setCartItems,
    setOrderPlaced,
    setShowCart,
    orders,
    setOrders,
}) => {
    return (
        <div
            style={{
                backgroundColor: "#222",
                padding: "15px",
                borderRadius: "8px",
                marginTop: "10px",
                maxWidth: "500px",
                marginLeft: "auto",
                marginRight: "auto",
            }}
        >
            <h3>Shopping Cart</h3>

            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cartItems.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "10px",
                                marginBottom: "8px",
                            }}
                        >
                            <span>
                                {item.title} - {
                                    new Intl.NumberFormat("nl-NL", {
                                        style: "currency",
                                        currency: "EUR",
                                    }).format(item.price)
                                }
                            </span>

                            <button
                                onClick={() => {
                                    setCartItems(
                                        cartItems.filter(
                                            (_, i) => i !== index
                                        )
                                    );
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <h4>
                        Total: {
                            new Intl.NumberFormat("nl-NL", {
                                style: "currency",
                                currency: "EUR",
                            }).format(
                                cartItems.reduce(
                                    (total, item) =>
                                        total + item.price,
                                    0
                                )
                            )
                        }
                    </h4>
                </>
            )}

            <button onClick={() => setCartItems([])}>
                Clear Cart
            </button>

            <button
                style={{ marginLeft: "10px" }}
                disabled={cartItems.length === 0}
                onClick={() => {
                    setOrders([
                        ...orders,
                        {
                            items: cartItems,
                            date: new Date().toLocaleString(),
                        },
                    ]);
                    setCartItems([]);
                    setOrderPlaced(true);
                    setShowCart(false);

                    setTimeout(() => {
                        setOrderPlaced(false);
                    }, 3000);
                }}
            >
                Checkout
            </button>
        </div>
    );
};