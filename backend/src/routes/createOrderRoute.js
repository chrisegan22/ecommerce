import { getDbConnection } from "../db";

export const createOrderRoute = {
    path: "/api/orders",
    method: "post",
    handler: async (req, res) => {

        const { userEmail, items, total } = req.body;

        const db = getDbConnection("ecommerce");

        const result = await db.collection("orders").insertOne({
            userEmail,
            items,
            total,
            createdAt: new Date(),
        });

        res.status(201).json(result);
    },
};