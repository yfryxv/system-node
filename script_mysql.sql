CREATE DATABASE IF NOT EXISTS login_app CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE login_app;

CREATE TABLE IF NOT EXISTS users (
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(50) NOT NULL UNIQUE,
email VARCHAR(100) NOT NULL UNIQUE,
password VARCHAR(255) NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- (opcional) crear un usuario MySQL para la aplicación
-- REPLACE 'nodeuser' y 'nodepass' por credenciales seguras
-- CREATE USER IF NOT EXISTS 'nodeuser'@'localhost' IDENTIFIED BY 'nodepass';
-- GRANT ALL PRIVILEGES ON login_app.* TO 'nodeuser'@'localhost';
-- FLUSH PRIVILEGES;


USE login_app;

INSERT IGNORE INTO users (username, email, password) VALUES ('juanperez', 'juanperez@email.com', '$2b$10$EG1cwQ.U9AYlLeZW62Jl8uXQELLLto7HUE7d46c.DYjtTJdIKxBY6');
INSERT IGNORE INTO users (username, email, password) VALUES ('maria_gomez', 'maria@email.com', '$2b$10$55aOTa6rHYsiDTke/S6O0OHYhGB.gr5nruC6mrtvSKFAfdqwTVgr2');
INSERT IGNORE INTO users (username, email, password) VALUES ('carlos89', 'carlos@email.com', '$2b$10$QVncFDZif5NhOD1cTSOOvesXtapSaGUvb.Mgj4EEKj0BPWKMDATl.');

-- Usuarios de prueba:
-- juanperez / 123456
-- maria_gomez / abcdef  
-- carlos89 / pass1234

-- Tabla de productos para reporte de producción de ventas
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(50) NOT NULL UNIQUE,
    nombre VARCHAR(255) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    cantidad INT NOT NULL DEFAULT 0,
    stock INT NOT NULL DEFAULT 0,
    fecha_entrega DATE,
    fecha_caducidad DATE,
    nombretienda VARCHAR(255) NOT NULL,
    nombrevendedor VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar 50 registros de prueba para productos
INSERT IGNORE INTO productos (codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor) VALUES
('PROD001', 'Laptop HP Pavilion 15', 899.99, 25, 20, '2024-01-15', '2025-01-15', 'TechStore Central', 'Carlos Mendoza'),
('PROD002', 'Mouse Inalámbrico Logitech', 29.99, 100, 85, '2024-01-10', '2026-01-10', 'TechStore Central', 'Carlos Mendoza'),
('PROD003', 'Teclado Mecánico RGB', 89.99, 50, 45, '2024-01-12', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD004', 'Monitor Samsung 24"', 199.99, 30, 25, '2024-01-08', '2027-01-08', 'TechStore Central', 'Carlos Mendoza'),
('PROD005', 'Auriculares Sony WH-1000XM4', 349.99, 15, 12, '2024-01-20', '2025-06-20', 'TechStore Central', 'Carlos Mendoza'),
('PROD006', 'Smartphone iPhone 14', 999.99, 20, 18, '2024-01-05', '2026-01-05', 'TechStore Central', 'Carlos Mendoza'),
('PROD007', 'Tablet iPad Air', 599.99, 12, 10, '2024-01-18', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD008', 'Cargador USB-C 65W', 39.99, 80, 70, '2024-01-14', '2026-01-14', 'TechStore Central', 'Carlos Mendoza'),
('PROD009', 'Disco Duro Externo 1TB', 79.99, 40, 35, '2024-01-11', '2027-01-11', 'TechStore Central', 'Carlos Mendoza'),
('PROD010', 'Webcam HD 1080p', 59.99, 25, 22, '2024-01-16', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD011', 'Impresora HP LaserJet', 189.99, 18, 15, '2024-01-09', '2026-01-09', 'TechStore Central', 'Carlos Mendoza'),
('PROD012', 'Router WiFi 6', 129.99, 22, 20, '2024-01-13', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD013', 'Cable HDMI 2.1', 19.99, 60, 55, '2024-01-17', '2026-01-17', 'TechStore Central', 'Carlos Mendoza'),
('PROD014', 'Adaptador USB-C a HDMI', 24.99, 35, 30, '2024-01-19', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD015', 'Memoria RAM DDR4 16GB', 89.99, 45, 40, '2024-01-21', '2026-01-21', 'TechStore Central', 'Carlos Mendoza'),
('PROD016', 'SSD NVMe 500GB', 69.99, 30, 28, '2024-01-22', '2027-01-22', 'TechStore Central', 'Carlos Mendoza'),
('PROD017', 'Placa Base ASUS B550', 149.99, 15, 12, '2024-01-23', '2026-01-23', 'TechStore Central', 'Carlos Mendoza'),
('PROD018', 'Procesador AMD Ryzen 5', 199.99, 20, 18, '2024-01-24', '2026-01-24', 'TechStore Central', 'Carlos Mendoza'),
('PROD019', 'Tarjeta Gráfica RTX 3060', 399.99, 8, 6, '2024-01-25', '2026-01-25', 'TechStore Central', 'Carlos Mendoza'),
('PROD020', 'Fuente de Poder 750W', 99.99, 25, 22, '2024-01-26', '2026-01-26', 'TechStore Central', 'Carlos Mendoza'),
('PROD021', 'Gabinete Gaming RGB', 79.99, 20, 18, '2024-01-27', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD022', 'Ventilador CPU Cooler', 49.99, 35, 32, '2024-01-28', '2026-01-28', 'TechStore Central', 'Carlos Mendoza'),
('PROD023', 'Pasta Térmica', 9.99, 50, 48, '2024-01-29', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD024', 'Cable SATA', 4.99, 100, 95, '2024-01-30', '2026-01-30', 'TechStore Central', 'Carlos Mendoza'),
('PROD025', 'Hub USB 3.0', 29.99, 40, 38, '2024-02-01', '2025-12-31', 'TechStore Central', 'Carlos Mendoza'),
('PROD026', 'Laptop Dell Inspiron 14', 749.99, 22, 20, '2024-02-02', '2025-02-02', 'TechStore Norte', 'María González'),
('PROD027', 'Mouse Gaming Razer', 79.99, 30, 28, '2024-02-03', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD028', 'Teclado Gaming Corsair', 129.99, 25, 23, '2024-02-04', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD029', 'Monitor LG 27" 4K', 299.99, 18, 16, '2024-02-05', '2027-02-05', 'TechStore Norte', 'María González'),
('PROD030', 'Auriculares Gaming SteelSeries', 199.99, 20, 18, '2024-02-06', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD031', 'Smartphone Samsung Galaxy S23', 899.99, 15, 13, '2024-02-07', '2026-02-07', 'TechStore Norte', 'María González'),
('PROD032', 'Tablet Samsung Galaxy Tab', 399.99, 12, 10, '2024-02-08', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD033', 'Cargador Inalámbrico 15W', 49.99, 35, 32, '2024-02-09', '2026-02-09', 'TechStore Norte', 'María González'),
('PROD034', 'Disco Duro Externo 2TB', 119.99, 25, 23, '2024-02-10', '2027-02-10', 'TechStore Norte', 'María González'),
('PROD035', 'Webcam 4K Logitech', 199.99, 15, 13, '2024-02-11', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD036', 'Impresora Canon PIXMA', 149.99, 20, 18, '2024-02-12', '2026-02-12', 'TechStore Norte', 'María González'),
('PROD037', 'Router Mesh WiFi 6E', 299.99, 12, 10, '2024-02-13', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD038', 'Cable Ethernet Cat6', 14.99, 80, 75, '2024-02-14', '2026-02-14', 'TechStore Norte', 'María González'),
('PROD039', 'Adaptador Thunderbolt 3', 79.99, 18, 16, '2024-02-15', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD040', 'Memoria RAM DDR5 32GB', 199.99, 20, 18, '2024-02-16', '2026-02-16', 'TechStore Norte', 'María González'),
('PROD041', 'SSD NVMe 1TB', 129.99, 25, 23, '2024-02-17', '2027-02-17', 'TechStore Norte', 'María González'),
('PROD042', 'Placa Base MSI X570', 199.99, 12, 10, '2024-02-18', '2026-02-18', 'TechStore Norte', 'María González'),
('PROD043', 'Procesador Intel i7-12700K', 349.99, 15, 13, '2024-02-19', '2026-02-19', 'TechStore Norte', 'María González'),
('PROD044', 'Tarjeta Gráfica RTX 4070', 599.99, 8, 6, '2024-02-20', '2026-02-20', 'TechStore Norte', 'María González'),
('PROD045', 'Fuente de Poder 850W Gold', 149.99, 18, 16, '2024-02-21', '2026-02-21', 'TechStore Norte', 'María González'),
('PROD046', 'Gabinete Fractal Design', 99.99, 15, 13, '2024-02-22', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD047', 'AIO Cooler 240mm', 89.99, 20, 18, '2024-02-23', '2026-02-23', 'TechStore Norte', 'María González'),
('PROD048', 'Cable PCIe 6+2 Pin', 12.99, 50, 48, '2024-02-24', '2026-02-24', 'TechStore Norte', 'María González'),
('PROD049', 'Hub Thunderbolt 4', 199.99, 10, 8, '2024-02-25', '2025-12-31', 'TechStore Norte', 'María González'),
('PROD050', 'Laptop MacBook Air M2', 1199.99, 10, 8, '2024-02-26', '2026-02-26', 'TechStore Sur', 'Ana Rodríguez');