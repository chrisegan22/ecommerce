import { Column } from "./Column";
import { Row } from "./Row";
import { Image } from "./Image";



export const ProductCard = ({ product, cartItems, setCartItems }) => {
    const { id, title, alt, imageSource, price, availability } = product;

    return (
        <Column
            style={{
                width: "200px",
                height: "350px",
                margin: "8px",
                padding: "8px",
                border: "2px solid lightgray",
                borderRadius: "8px",
            }}
        >
            <Image src={imageSource} alt={alt} title={title} />
            <h3>{title}</h3>
            <Row>
                <h4>
                    {new Intl.NumberFormat('nl-NL', {
                        style: 'currency',
                        currency: 'EUR',
                    }).format(price)}
                </h4>

                {!availability && (
                    <p style={{ color: "red", fontStyle: "italic" }}>Out of Stock</p>
                )}
            </Row>
            <button
                disabled={
                    !availability ||
                    !localStorage.getItem("token")
                }
                onClick={() => {
                    setCartItems([...cartItems, product]);
                }}
            >
                Add to Cart 🛒
            </button>
        </Column>


    );
};