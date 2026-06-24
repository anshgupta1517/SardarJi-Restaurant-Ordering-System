const db = require("../db");

// GET ALL MENU ITEMS
exports.getMenu = (req, res) => {

    db.query(
        "SELECT * FROM menu_items ORDER BY id DESC",
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);
        }
    );
};

// ADD MENU ITEM
exports.addMenuItem = (req, res) => {

    const {
        item_name,
        category,
        description,
        price,
        image_url
    } = req.body;

    db.query(
        `INSERT INTO menu_items
        (item_name, category, description, price, image_url)
        VALUES (?, ?, ?, ?, ?)`,
        [
            item_name,
            category,
            description,
            price,
            image_url
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "Menu Item Added",
                id: result.insertId
            });
        }
    );
};

// UPDATE MENU ITEM
exports.updateMenuItem = (req, res) => {

    const { id } = req.params;

    const {
        item_name,
        category,
        description,
        price,
        image_url,
        is_available
    } = req.body;

    db.query(
        `UPDATE menu_items
        SET item_name=?,
            category=?,
            description=?,
            price=?,
            image_url=?,
            is_available=?
        WHERE id=?`,
        [
            item_name,
            category,
            description,
            price,
            image_url,
            is_available,
            id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "Menu Updated"
            });
        }
    );
};

// DELETE MENU ITEM
exports.deleteMenuItem = (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM menu_items WHERE id=?",
        [id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "Menu Item Deleted"
            });
        }
    );
};