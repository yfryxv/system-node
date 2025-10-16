const pool = require('../db');

class Product {
  static async getAll() {
    const [rows] = await pool.query(
      'SELECT codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor, created_at FROM productos ORDER BY created_at DESC'
    );
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query(
      'SELECT * FROM productos WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async getByCode(codigo) {
    const [rows] = await pool.query(
      'SELECT * FROM productos WHERE codigo = ?',
      [codigo]
    );
    return rows[0];
  }

  static async create(productData) {
    const { codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor } = productData;
    const [result] = await pool.query(
      'INSERT INTO productos (codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor]
    );
    return result.insertId;
  }

  static async update(id, productData) {
    const { codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor } = productData;
    const [result] = await pool.query(
      'UPDATE productos SET codigo = ?, nombre = ?, precio = ?, cantidad = ?, stock = ?, fecha_entrega = ?, fecha_caducidad = ?, nombretienda = ?, nombrevendedor = ? WHERE id = ?',
      [codigo, nombre, precio, cantidad, stock, fecha_entrega, fecha_caducidad, nombretienda, nombrevendedor, id]
    );
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await pool.query(
      'DELETE FROM productos WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }

  static async getByStore(nombretienda) {
    const [rows] = await pool.query(
      'SELECT * FROM productos WHERE nombretienda = ? ORDER BY created_at DESC',
      [nombretienda]
    );
    return rows;
  }

  static async getByVendor(nombrevendedor) {
    const [rows] = await pool.query(
      'SELECT * FROM productos WHERE nombrevendedor = ? ORDER BY created_at DESC',
      [nombrevendedor]
    );
    return rows;
  }

  static async getLowStock(threshold = 10) {
    const [rows] = await pool.query(
      'SELECT * FROM productos WHERE stock < ? ORDER BY stock ASC',
      [threshold]
    );
    return rows;
  }
}

module.exports = Product;
