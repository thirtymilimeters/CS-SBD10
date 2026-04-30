const db = require('../config/database');

class Item {
  static async findAll() {
    const result = await db.query('SELECT * FROM items ORDER BY id');
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query('SELECT * FROM items WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async create({ name, price, stock, image }) {
    const result = await db.query(
      'INSERT INTO items (name, price, stock, image) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, price, stock, image]
    );
    return result.rows[0];
  }

  static async update(id, { name, price, stock, image }) {
    const result = await db.query(
      'UPDATE items SET name = COALESCE($1, name), price = COALESCE($2, price), stock = COALESCE($3, stock), image = COALESCE($4, image) WHERE id = $5 RETURNING *',
      [name, price, stock, image, id]
    );
    return result.rows[0];
  }
}

module.exports = Item;