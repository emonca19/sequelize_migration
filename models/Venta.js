import { DataTypes, Model } from "sequelize";

export function initVenta(sequelize) {
  class Venta extends Model {
    static associate(models) {
      Venta.hasMany(models.ProductoVenta, { foreignKey: "idventa" });
    }
  }

  Venta.init(
    {
      total: DataTypes.DECIMAL,
      iva: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "Venta",
      tableName: "Venta",
      timestamps: true,
    }
  );

  return Venta;
}
