import { Venta } from '../models/index.js';

class VentaDAO {
  constructor() {}

  /**
   * Crear una nueva venta
   * @param {number} total
   * @param {number} iva
   */
  async crearVenta(total, iva) {
    try {
      const venta = await Venta.create({ total, iva });
      return venta;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener todas las ventas
   * @returns {Promise<Array>}
   */
  async obtenerVentas() {
    try {
      const ventas = await Venta.findAll();
      return ventas;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener una venta por su ID
   * @param {number} id
   */
  async obtenerVentaPorId(id) {
    try {
      const venta = await Venta.findByPk(id);
      return venta;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar una venta por su ID
   * @param {number} id
   * @param {number} total
   * @param {number} iva
   */
  async actualizarVenta(id, total, iva) {
    try {
      await Venta.update({ total, iva }, { where: { id } });
      const ventaActualizada = await Venta.findByPk(id);
      return ventaActualizada;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar una venta por su ID
   * @param {number} id
   */
  async eliminarVenta(id) {
    try {
      const venta = await Venta.findByPk(id);
      if (!venta) {
        throw new Error("Venta no encontrada");
      }
      await venta.destroy();
      return "Venta eliminada con éxito";
    } catch (error) {
      throw error;
    }
  }
}

export default new VentaDAO();
