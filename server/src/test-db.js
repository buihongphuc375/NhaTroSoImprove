const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ntssdb", "root", "*Phuc2004*", {
  host: "127.0.0.1",
  port: 3306,
  dialect: "mysql",
  logging: false,
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected!");
  } catch (error) {
    console.error("❌ Unable to connect to DB:", error);
  }
})();
