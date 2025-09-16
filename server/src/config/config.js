const common = {
  dialect: process.env.DB_DIALECT || "mysql",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  logging: false,
  timezone: "+07:00",
};

export default {
  development: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || "*Phuc2004*",
    database: process.env.DB_DATABASE || "ntssdb",
    ...common,
  },
  test: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_DATABASE || "nhatro_test",
    ...common,
  },
  production: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_DATABASE || "nhatro_prod",
    ...common,
  },
};
