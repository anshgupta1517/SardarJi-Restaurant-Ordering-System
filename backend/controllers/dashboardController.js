const db = require("../db");

// TOTAL STATS
exports.getStats = (req, res) => {

    const stats = {};

    db.query(
        "SELECT COUNT(*) AS totalOrders FROM orders",
        (err, orderResult) => {

            if (err) {
                return res.status(500).json(err);
            }

            stats.totalOrders =
                orderResult[0].totalOrders;

            db.query(
                "SELECT COUNT(*) AS totalCustomers FROM customers",
                (err, customerResult) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    stats.totalCustomers =
                        customerResult[0].totalCustomers;

                    db.query(
                        `SELECT
                            IFNULL(SUM(total_amount),0)
                            AS revenue
                         FROM orders
                         WHERE payment_status='Paid'`,
                        (err, revenueResult) => {

                            if (err) {
                                return res.status(500).json(err);
                            }

                            stats.revenue =
                                revenueResult[0].revenue;

                            res.json(stats);
                        }
                    );
                }
            );
        }
    );
};

// RECENT ORDERS
exports.getRecentOrders = (req, res) => {

    db.query(
        `SELECT
            orders.id,
            customers.customer_name,
            orders.total_amount,
            orders.order_status,
            orders.created_at
         FROM orders
         JOIN customers
         ON orders.customer_id = customers.id
         ORDER BY orders.id DESC
         LIMIT 10`,
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);
        }
    );
};