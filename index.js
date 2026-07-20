require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");
const sequelize = require("sequelize");
const routes = require("./routes/routes");

require("./models/products");
require("./models/user");

console.log("Model Sequelize:");
console.log(db.conn.models);
console.log(Object.keys(db.conn.models));

// ...

const app = express();
app.use(express.json());
app.use(
  express.urlencoded({
    extended: false,
  })
);
app.use(cors());

// ...

app.use("/", routes);
app.use("/static", express.static(path.join(__dirname, "static")));

const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", async function () {
  console.log("server start on", port);

  try {
    await db.conn.authenticate();
    console.log("Database terhubung");

    console.log("Mulai membuat tabel...");

    await db.conn.sync({ force: false });

    console.log("Semua tabel berhasil dibuat");

  } catch (err) {
    console.error("ERROR SYNC:");
    console.error(err);
  }
});
