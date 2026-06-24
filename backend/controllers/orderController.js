const db = require("../db");

// CREATE ORDER
exports.createOrder = (req, res) => {

    const {
        customer_name,
        phone,
        address,
        items
    } = req.body;

    db.query(
        "INSERT INTO customers (customer_name, phone, address) VALUES (?, ?, ?)",
        [customer_name, phone, address],
        (err, customerResult) => {

            if (err) {
                return res.status(500).json(err);
            }

            const customerId = customerResult.insertId;

            db.query(
                "INSERT INTO orders (customer_id) VALUES (?)",
                [customerId],
                (err, orderResult) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    const orderId = orderResult.insertId;

                    let totalAmount = 0;
                    let completed = 0;

                    items.forEach((item) => {

                        totalAmount +=
                            item.price * item.quantity;

                        db.query(
                            `INSERT INTO order_items
                            (order_id, menu_item_id, quantity, item_price)
                            VALUES (?, ?, ?, ?)`,
                            [
                                orderId,
                                item.menu_item_id,
                                item.quantity,
                                item.price
                            ],
                            (err) => {

                                if (err) {
                                    return res.status(500).json(err);
                                }

                                completed++;

                                if (completed === items.length) {

                                    db.query(
                                        `UPDATE orders
                                         SET total_amount=?
                                         WHERE id=?`,
                                        [totalAmount, orderId]
                                    );

                                    res.json({
                                        success: true,
                                        orderId,
                                        totalAmount
                                    });
                                }
                            }
                        );
                    });

                }
            );

        }
    );
};

// GET ALL ORDERS
exports.getOrders = (req, res) => {

    db.query(
        `SELECT
            orders.id,
            customers.customer_name,
            customers.phone,
            orders.total_amount,
            orders.order_status,
            orders.created_at
        FROM orders
        JOIN customers
        ON orders.customer_id = customers.id
        ORDER BY orders.id DESC`,
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);
        }
    );
};

// UPDATE STATUS
exports.updateOrderStatus = (req, res) => {

    const { id } = req.params;

    const { order_status } = req.body;

    db.query(
        "UPDATE orders SET order_status=? WHERE id=?",
        [order_status, id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "Order Status Updated"
            });
        }
    );
};

// GET SINGLE ORDER
exports.getOrderById = (req, res) => {

    const { id } = req.params;

    db.query(
        `SELECT
            orders.*,
            customers.customer_name,
            customers.phone,
            customers.address
         FROM orders
         JOIN customers
         ON orders.customer_id = customers.id
         WHERE orders.id=?`,
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results[0]);
        }
    );
};