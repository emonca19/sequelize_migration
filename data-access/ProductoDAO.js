import { Producto } from '../models/index.js';

class ProductoDAO {
  constructor() {}

  /**
   * Crear un nuevo producto
   * @param {string} nombre
   * @param {number} precio
   * @param {number} cantidad
   */
  async crearProducto(nombre, precio, cantidad) {
    try {
      const producto = await Producto.create({ nombre, precio, cantidad });
      return producto;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener todos los productos
   * @returns {Promise<Array>}
   */
  async obtenerProductos() {
    try {
      const productos = await Producto.findAll();
      return productos;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener un producto por su ID
   * @param {number} id
   */
  async obtenerProductoPorId(id) {
    try {
      const producto = await Producto.findByPk(id);
      return producto;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar un producto por su ID
   * @param {number} id
   * @param {string} nombre
   * @param {number} precio
   * @param {number} cantidad
   */
  async actualizarProducto(id, nombre, precio, cantidad) {
    try {
      await Producto.update({ nombre, precio, cantidad }, { where: { id } });
      const productoActualizado = await Producto.findByPk(id);
      return productoActualizado;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar un producto por su ID
   * @param {number} id
   */
  async eliminarProducto(id) {
    try {
      const producto = await Producto.findByPk(id);
      if (!producto) {
        throw new Error("Producto no encontrado");
      }
      await producto.destroy();
      return "Producto eliminado con éxito";
    } catch (error) {
      throw error;
    }
  }
}

export default new ProductoDAO();
