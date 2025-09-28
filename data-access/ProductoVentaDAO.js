import { ProductoVenta } from "../models/index.js";

class ProductoVentaDAO {
  constructor() {}

  /**
   * Crear un nuevo registro de producto en venta
   * @param {number} idventa
   * @param {number} idproducto
   * @param {number} cantidadvendida
   * @param {number} subtotal
   * @param {number} precioVenta
   */
  async crearProductoVenta(
    idventa,
    idproducto,
    cantidadvendida,
    subtotal,
    precioVenta
  ) {
    try {
      const productoVenta = await ProductoVenta.create({
        idventa,
        idproducto,
        cantidadvendida,
        subtotal,
        precioVenta,
      });
      return productoVenta;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener todos los productos en venta
   * @returns {Promise<Array>}
   */
  async obtenerProductosVenta() {
    try {
      const productosVenta = await ProductoVenta.findAll();
      return productosVenta;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener un producto en venta por su ID
   * @param {number} id
   */
  async obtenerProductoVentaPorId(id) {
    try {
      const productoVenta = await ProductoVenta.findByPk(id);
      return productoVenta;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar un producto en venta por ID
   * @param {number} id
   * @param {number} idventa
   * @param {number} idproducto
   * @param {number} cantidadvendida
   * @param {number} subtotal
   * @param {number} precioventa
   */
  async actualizarProductoVenta(
    id,
    idventa,
    idproducto,
    cantidadvendida,
    subtotal,
    precioventa
  ) {
    try {
      await ProductoVenta.update(
        { idventa, idproducto, cantidadvendida, subtotal, precioventa },
        { where: { id } }
      );
      const productoVentaActualizada = await ProductoVenta.findByPk(id);
      return productoVentaActualizada;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar un producto en venta por ID
   * @param {number} id
   */
  async eliminarProductoVenta(id) {
    try {
      const productoVenta = await ProductoVenta.findByPk(id);
      if (!productoVenta) {
        throw new Error("ProductoVenta no encontrado");
      }
      await productoVenta.destroy();
      return "ProductoVenta eliminado con éxito";
    } catch (error) {
      throw error;
    }
  }
}

export default new ProductoVentaDAO();
