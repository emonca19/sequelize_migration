import { DataTypes, Model } from "sequelize";

export function initProductoVenta(sequelize) {
  class ProductoVenta extends Model {
    static associate(models) {
      ProductoVenta.belongsTo(models.Venta, { foreignKey: "idventa" });
      ProductoVenta.belongsTo(models.Producto, { foreignKey: "idproducto" });
    }
  }

  ProductoVenta.init(
    {
      idventa: DataTypes.INTEGER,
      idproducto: DataTypes.INTEGER,
      cantidadvendida: DataTypes.INTEGER,
      subtotal: DataTypes.DECIMAL,
      precioVenta: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "ProductoVenta",
      tableName: "ProductoVenta",
      timestamps: true,
    }
  );

  return ProductoVenta;
}
