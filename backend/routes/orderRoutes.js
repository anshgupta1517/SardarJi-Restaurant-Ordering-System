const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const orderController =
require("../controllers/orderController");

// CUSTOMER ORDER
router.post(
    "/",
    orderController.createOrder
);

// ADMIN
router.get(
    "/",
    authMiddleware,
    orderController.getOrders
);

router.get(
    "/:id",
    authMiddleware,
    orderController.getOrderById
);

router.put(
    "/:id/status",
    authMiddleware,
    orderController.updateOrderStatus
);

module.exports = router;