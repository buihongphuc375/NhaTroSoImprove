import { Sequelize } from "sequelize";
import configFile from "./config.js"; // Import config từ file config.js

const env = process.env.NODE_ENV || "development";
const config = configFile[env];

// Sử dụng config từ file config.js thay vì hardcode
const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
    port: config.port || 3306,
    logging: config.logging || false,
    timezone: "+07:00",
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully!");

    // Sync database in development
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync({ alter: true });
      console.log("✅ Database synchronized!");
    }
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error.message);
    console.error("Please check your database configuration in .env file");
    process.exit(1);
  }
};

export default connectDB;
export { sequelize };
