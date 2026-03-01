import "dotenv/config";
import db from "#db/client";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  const employeesToInsert = [
    { name: "Alice Johnson", birthday: "1990-04-12", salary: 60000 },
    { name: "Brian Smith", birthday: "1985-09-23", salary: 75000 },
    { name: "Carla Martinez", birthday: "1992-01-30", salary: 68000 },
    { name: "Daniel Lee", birthday: "1988-07-14", salary: 72000 },
    { name: "Emma Davis", birthday: "1995-11-05", salary: 58000 },
    { name: "Frank Wilson", birthday: "1983-03-18", salary: 80000 },
    { name: "Grace Kim", birthday: "1991-06-27", salary: 65000 },
    { name: "Henry Brown", birthday: "1987-12-09", salary: 71000 },
    { name: "Isabella Clark", birthday: "1993-08-21", salary: 63000 },
    { name: "Jack Thompson", birthday: "1989-02-16", salary: 69000 }
  ];

  for (const employee of employeesToInsert) {
    const sqlText = `
      INSERT INTO employees (name, birthday, salary)
      VALUES ($1, $2, $3);
    `;

    const sqlValues = [
      employee.name,
      employee.birthday,
      employee.salary
    ];

    await db.query(sqlText, sqlValues);
  }
}
