export const Row = ({children, style}) => {
    return (
        <div
            style={{
            display:"flex",
            felxDirection: "row",
            gap:"8px",
            justifyContent: "space-between",
            alignItems: "center",
            ...style,
        }}
        >
            {children}
        </div>
    );
};