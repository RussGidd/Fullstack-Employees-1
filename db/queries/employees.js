import db from "../client.js";

/** @returns the employee created according to the provided details */
export async function createEmployee({ name, birthday, salary }) {
  const sqlText = `
    INSERT INTO employees (name, birthday, salary)
    VALUES ($1, $2, $3)
    RETURNING id, name, birthday, salary;
  `;

  const sqlValues = [name, birthday, salary];

  const result = await db.query(sqlText, sqlValues);
  return result.rows[0];
}

// === Part 2 ===

/** @returns all employees */
export async function getEmployees() {
  const sqlText = `
    SELECT id, name, birthday, salary
    FROM employees
    ORDER BY id;
  `;

  const result = await db.query(sqlText);
  return result.rows;
}

/**
 * @returns the employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function getEmployee(id) {
  const sqlText = `
    SELECT id, name, birthday, salary
    FROM employees
    WHERE id = $1;
  `;

  const sqlValues = [id];

  const result = await db.query(sqlText, sqlValues);
  return result.rows[0];
}

/**
 * @returns the updated employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function updateEmployee({ id, name, birthday, salary }) {
  const sqlText = `
    UPDATE employees
    SET name = $1,
        birthday = $2,
        salary = $3
    WHERE id = $4
    RETURNING id, name, birthday, salary;
  `;

  const sqlValues = [name, birthday, salary, id];

  const result = await db.query(sqlText, sqlValues);
  return result.rows[0];
}

/**
 * @returns the deleted employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function deleteEmployee(id) {
  const sqlText = `
    DELETE FROM employees
    WHERE id = $1
    RETURNING id, name, birthday, salary;
  `;

  const sqlValues = [id];

  const result = await db.query(sqlText, sqlValues);
  return result.rows[0];
}
