export const Cart = ({
    cartItems,
    setCartItems,
    setOrderPlaced,
    setShowCart,
    orders,
    setOrders,
}) => {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please log in before placing an order.");
        return;
    }
    const placeOrder = async () => {
        const total = cartItems.reduce(
            (total, item) => total + item.price,
            0
        );

        const userEmail = localStorage.getItem("email");

        const response = await fetch(
            "http://localhost:8080/api/orders",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userEmail,
                    items: cartItems,
                    total,
                }),
            }
        );

        console.log(await response.json());

        setOrders([
            ...orders,
            {
                items: cartItems,
                total,
                date: new Date().toLocaleString(),
            },
        ]);

        setCartItems([]);
        setOrderPlaced(true);
        setShowCart(false);

        setTimeout(() => {
            setOrderPlaced(false);
        }, 3000);
    };

    const groupedCartItems = Object.values(
        cartItems.reduce((acc, item) => {
            if (!acc[item.id]) {
                acc[item.id] = {
                    ...item,
                    quantity: 0,
                };
            }

            acc[item.id].quantity += 1;

            return acc;
        }, {})
    );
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
                    {groupedCartItems.map((item) => (
                        <div
                            key={item.id}
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "10px",
                                marginBottom: "8px",
                            }}
                        >
                            <span>
                                {item.title} x{item.quantity} - {
                                    new Intl.NumberFormat("nl-NL", {
                                        style: "currency",
                                        currency: "EUR",
                                    }).format(item.price * item.quantity)
                                }
                            </span>

                            <button
                                onClick={() => {
                                    const itemIndex = cartItems.findIndex(
                                        (cartItem) => cartItem.id === item.id
                                    );

                                    if (itemIndex === -1) return;

                                    const updatedCart = [...cartItems];

                                    updatedCart.splice(itemIndex, 1);

                                    setCartItems(updatedCart);
                                }}
                            >
                                ➖
                            </button>
                            <button
                                onClick={() => {
                                    setCartItems([
                                        ...cartItems,
                                        {
                                            ...item,
                                        },
                                    ]);
                                }}
                            >
                                ➕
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
                onClick={placeOrder}
            >
                Checkout
            </button>
        </div>
    );
};