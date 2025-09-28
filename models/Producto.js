import { DataTypes, Model } from "sequelize";

export function initProducto(sequelize) {
  class Producto extends Model {
    static associate(models) {
      Producto.hasMany(models.ProductoVenta, { foreignKey: "idproducto" });
    }
  }

  Producto.init(
    {
      nombre: DataTypes.STRING,
      precio: DataTypes.DECIMAL,
      cantidad: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Producto",
      tableName: "Productos",
      timestamps: true,
    }
  );

  return Producto;
}
