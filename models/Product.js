const { docClient, TABLE_NAME } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Product {
  /**
   * Create a new product
   * @param {Object} data - Product data
   * @returns {Promise<Object>} Created product
   */
  static async create(data) {
    const product = {
      id: uuidv4(),
      name: data.name,
      price: parseFloat(data.price),
      unit_in_stock: parseInt(data.unit_in_stock),
      url_image: data.url_image || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const params = {
      TableName: TABLE_NAME,
      Item: product
    };

    try {
      await docClient.put(params).promise();
      return { success: true, data: product };
    } catch (error) {
      console.error('Error creating product:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Find all products
   * @param {Number} limit - Limit number of results
   * @returns {Promise<Array>} Array of products
   */
  static async findAll(limit = 100) {
    const params = {
      TableName: TABLE_NAME,
      Limit: limit
    };

    try {
      const result = await docClient.scan(params).promise();
      return { success: true, data: result.Items || [] };
    } catch (error) {
      console.error('Error finding products:', error);
      return { success: false, error: error.message, data: [] };
    }
  }

  /**
   * Find product by ID
   * @param {String} id - Product ID
   * @returns {Promise<Object>} Product object
   */
  static async findById(id) {
    const params = {
      TableName: TABLE_NAME,
      Key: { id }
    };

    try {
      const result = await docClient.get(params).promise();
      if (!result.Item) {
        return { success: false, error: 'Product not found' };
      }
      return { success: true, data: result.Item };
    } catch (error) {
      console.error('Error finding product:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update product
   * @param {String} id - Product ID
   * @param {Object} data - Updated data
   * @returns {Promise<Object>} Updated product
   */
  static async update(id, data) {
    // First, get the existing product
    const existing = await this.findById(id);
    if (!existing.success) {
      return existing;
    }

    const updateExpression = [];
    const expressionAttributeNames = {};
    const expressionAttributeValues = {};

    // Build update expression dynamically
    if (data.name !== undefined) {
      updateExpression.push('#name = :name');
      expressionAttributeNames['#name'] = 'name';
      expressionAttributeValues[':name'] = data.name;
    }

    if (data.price !== undefined) {
      updateExpression.push('#price = :price');
      expressionAttributeNames['#price'] = 'price';
      expressionAttributeValues[':price'] = parseFloat(data.price);
    }

    if (data.unit_in_stock !== undefined) {
      updateExpression.push('#unit_in_stock = :unit_in_stock');
      expressionAttributeNames['#unit_in_stock'] = 'unit_in_stock';
      expressionAttributeValues[':unit_in_stock'] = parseInt(data.unit_in_stock);
    }

    if (data.url_image !== undefined) {
      updateExpression.push('#url_image = :url_image');
      expressionAttributeNames['#url_image'] = 'url_image';
      expressionAttributeValues[':url_image'] = data.url_image;
    }

    // Always update updated_at
    updateExpression.push('#updated_at = :updated_at');
    expressionAttributeNames['#updated_at'] = 'updated_at';
    expressionAttributeValues[':updated_at'] = new Date().toISOString();

    const params = {
      TableName: TABLE_NAME,
      Key: { id },
      UpdateExpression: `SET ${updateExpression.join(', ')}`,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW'
    };

    try {
      const result = await docClient.update(params).promise();
      return { success: true, data: result.Attributes };
    } catch (error) {
      console.error('Error updating product:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete product
   * @param {String} id - Product ID
   * @returns {Promise<Object>} Delete result
   */
  static async delete(id) {
    // First check if product exists
    const existing = await this.findById(id);
    if (!existing.success) {
      return existing;
    }

    const params = {
      TableName: TABLE_NAME,
      Key: { id }
    };

    try {
      await docClient.delete(params).promise();
      return { success: true, data: existing.data };
    } catch (error) {
      console.error('Error deleting product:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Search products by name
   * @param {String} keyword - Search keyword
   * @returns {Promise<Array>} Array of matching products
   */
  static async search(keyword) {
    const params = {
      TableName: TABLE_NAME,
      FilterExpression: 'contains(#name, :keyword)',
      ExpressionAttributeNames: {
        '#name': 'name'
      },
      ExpressionAttributeValues: {
        ':keyword': keyword
      }
    };

    try {
      const result = await docClient.scan(params).promise();
      return { success: true, data: result.Items || [] };
    } catch (error) {
      console.error('Error searching products:', error);
      return { success: false, error: error.message, data: [] };
    }
  }
}

module.exports = Product;
