//Database configuration

const Pool = require("pg").Pool;

const pool = new Pool({
  user: "postgres", //DB Username
  password: "1234", //DB Password
  host: "localhost", //localhost
  port: 5432, //DB Port
  database: "pern_tasks", //pgAdmin Database Name
});

module.exports = pool;