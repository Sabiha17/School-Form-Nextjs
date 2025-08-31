// lib/db.js
import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",       // change if your MySQL username is different
  password: "",       // put your MySQL password here
  database: "school_db",
});
