const { Sequelize } = require("sequelize");

const conn = new Sequelize("aiven_db", "root", "", {
  host: "localhost",
  port: 3306,
  dialect: "mysql",
  logging: console.log,
});

module.exports = {
  conn,
};