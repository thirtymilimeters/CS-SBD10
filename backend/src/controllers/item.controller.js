const ItemService = require('../services/item.service');

class ItemController {
  // Mengambil semua produk
  static async getAllItems(req, res, next) {
    try {
      const items = await ItemService.getAllItems();
      res.status(200).json({
        success: true,
        message: 'Items retrieved successfully',
        payload: items,
      });
    } catch (error) {
      next(error);
    }
  }

  // Mengambil produk berdasarkan ID
  static async getItemById(req, res, next) {
    try {
      const { id } = req.params;
      const item = await ItemService.getItemById(id);
      res.status(200).json({
        success: true,
        message: 'Item retrieved successfully',
        payload: item,
      });
    } catch (error) {
      next(error);
    }
  }

  // Membuat produk baru
  static async createItem(req, res, next) {
    try {
      const { name, price, stock, image } = req.body;
      const item = await ItemService.createItem({ name, price, stock, image });
      res.status(201).json({
        success: true,
        message: 'Item created successfully',
        payload: item,
      });
    } catch (error) {
      next(error);
    }
  }

  // Memperbarui produk
  static async updateItem(req, res, next) {
    try {
      const { name, price, stock, image } = req.body;
      const updatedItem = await ItemService.updateItem(req.params.id, { name, price, stock, image });
      res.status(200).json(updatedItem);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ItemController;