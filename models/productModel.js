const pool = require('../config/db');

async function getAllProducts() {
  const [rows] = await pool.execute('SELECT id, name, category, price, stock FROM products ORDER BY id');
  return rows;
}

async function getProductById(id) {
  const [rows] = await pool.execute(
    'SELECT id, name, category, price, stock FROM products WHERE id = ?',
    [id]
  );
  return rows[0]; // undefined if not found
}

async function getProductsByIds(ids) {
  if (ids.length === 0) return [];
  const placeholders = ids.map(() => '?').join(', ');
  const [rows] = await pool.execute(
    `SELECT id, name, category, price, stock FROM products WHERE id IN (${placeholders})`,
    ids
  );
  return rows;
}

module.exports = { getAllProducts, getProductById, getProductsByIds };
