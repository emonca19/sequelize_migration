import { Sequelize } from "sequelize";
import { initProducto } from "./Producto.js";
import { initVenta } from "./Venta.js";
import { initProductoVenta } from "./Productoventa.js";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cargar la configuración
const config = JSON.parse(
  readFileSync(join(__dirname, "..", "config", "config.json"), "utf8")
);
const env = process.env.NODE_ENV || "development";
const dbConfig = config[env];

export const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
  }
);

export const Producto = initProducto(sequelize);
export const Venta = initVenta(sequelize);
export const ProductoVenta = initProductoVenta(sequelize);

const models = { Producto, Venta, ProductoVenta };

// correr asociaciones
Object.values(models).forEach((m) => {
  if (typeof m.associate === "function") {
    m.associate(models);
  }
});
