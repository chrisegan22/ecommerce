import { getDbConnection } from "../db";

export const getOrdersRoute = {
    path: "/api/orders",
    method: "get",
    handler: async (req, res) => {

        const db = getDbConnection("ecommerce");

        const userEmail = req.query.email;

        const orders = await db
            .collection("orders")
            .find({ userEmail })
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json(orders);
    },
};