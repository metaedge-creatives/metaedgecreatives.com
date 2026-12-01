const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const mysql = require("mysql2/promise");

async function main() {
  const conn = await mysql.createConnection({
    host: "127.0.0.1",
    user: "metaedge",
    password: "Ihavethelogins123$",
    database: "metaedge"
  });
  
  const id = crypto.randomUUID();
  const hash = await bcrypt.hash("Ihavethelogins321", 10);
  
  await conn.execute("DELETE FROM employees WHERE email = ?", ["wmisaw99@gmail.com"]);
  await conn.execute(
    "INSERT INTO employees (id, email, name, password_hash, role, designation, phone, access_level, is_active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())",
    [id, "wmisaw99@gmail.com", "Wisam", hash, "super_admin", "CEO", "+92 333 5063129", "full", 1]
  );
  
  console.log("Super Admin created!");
  console.log("Email: wmisaw99@gmail.com");
  console.log("Password: Ihavethelogins321");
  await conn.end();
}

main().catch(e => console.error("Error:", e.message));
