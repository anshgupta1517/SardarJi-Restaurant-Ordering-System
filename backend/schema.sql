-- ==========================================
-- DATABASE
-- ==========================================

CREATE DATABASE IF NOT EXISTS sardarji_restaurant;

USE sardarji_restaurant;

-- ==========================================
-- ADMINS
-- ==========================================

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin','staff') DEFAULT 'staff',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- CUSTOMERS
-- ==========================================

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- MENU ITEMS
-- ==========================================

CREATE TABLE menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(255),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- ORDERS
-- ==========================================

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,

    customer_id INT NOT NULL,

    total_amount DECIMAL(10,2) DEFAULT 0,

    order_status ENUM(
        'Pending',
        'Confirmed',
        'Preparing',
        'Ready',
        'Out For Delivery',
        'Delivered',
        'Cancelled'
    ) DEFAULT 'Pending',

    payment_status ENUM(
        'Pending',
        'Paid',
        'Failed'
    ) DEFAULT 'Pending',

    order_source ENUM(
        'WhatsApp',
        'Website',
        'Walk-In'
    ) DEFAULT 'WhatsApp',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(customer_id)
    REFERENCES customers(id)
    ON DELETE CASCADE
);

-- ==========================================
-- ORDER ITEMS
-- ==========================================

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,

    order_id INT NOT NULL,

    menu_item_id INT NOT NULL,

    quantity INT DEFAULT 1,

    item_price DECIMAL(10,2) NOT NULL,

    FOREIGN KEY(order_id)
    REFERENCES orders(id)
    ON DELETE CASCADE,

    FOREIGN KEY(menu_item_id)
    REFERENCES menu_items(id)
);

-- ==========================================
-- PAYMENTS
-- ==========================================

CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,

    order_id INT NOT NULL,

    amount DECIMAL(10,2) NOT NULL,

    payment_method ENUM(
        'Cash',
        'UPI',
        'Card'
    ) DEFAULT 'UPI',

    payment_status ENUM(
        'Pending',
        'Completed',
        'Failed'
    ) DEFAULT 'Pending',

    paid_at TIMESTAMP NULL,

    FOREIGN KEY(order_id)
    REFERENCES orders(id)
    ON DELETE CASCADE
);

-- ==========================================
-- WHATSAPP MESSAGES
-- ==========================================

CREATE TABLE whatsapp_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,

    customer_phone VARCHAR(20),

    message_type ENUM(
        'Incoming',
        'Outgoing'
    ) NOT NULL,

    message_text TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- SAMPLE MENU
-- ==========================================

INSERT INTO menu_items
(item_name, category, description, price)
VALUES

(
'Malai Chaap',
'Chaap',
'Creamy chaap cooked with rich spices',
200
),

(
'Afghani Chaap',
'Chaap',
'Afghani style chaap',
220
),

(
'Paneer Tikka',
'Starter',
'Grilled paneer cubes',
250
),

(
'Tandoori Momos',
'Momos',
'Tandoori Veg Momos',
180
),

(
'Cold Coffee',
'Beverage',
'Chilled Coffee',
120
);

-- ==========================================
-- DEFAULT ADMIN
-- Password hash will be updated later
-- ==========================================

INSERT INTO admins
(full_name,email,password_hash,role)
VALUES
(
'Super Admin',
'admin@sardarji.com',
'CHANGE_ME_LATER',
'admin'
);