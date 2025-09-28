import { sequelize } from './models/index.js';
import ProductoDAO from './data-access/ProductoDAO.js';
import VentaDAO from './data-access/VentaDAO.js';
import ProductoVentaDAO from './data-access/ProductoVentaDAO.js';

async function main() {
  try {
    await sequelize.authenticate();
    console.log('DB conectada ✅');

    // Dev: sincronizar si no estás usando migraciones aún
    // await sequelize.sync({ alter: false });

    const producto = await ProductoDAO.crearProducto('Producto 1', 10.99, 50);
    console.log('Producto creado:', producto.toJSON());

    const venta = await VentaDAO.crearVenta(15.0, 18);
    console.log('Venta creada:', venta.toJSON());

    const pv = await ProductoVentaDAO.crearProductoVenta(
      venta.id, producto.id, 3, 32.97, 10.99
    );
    console.log('ProductoVenta creado:', pv.toJSON());
  } catch (e) {
    console.error('Error:', e);
  } finally {
    await sequelize.close();
    console.log('DB cerrada ✅');
  }
}

main();
