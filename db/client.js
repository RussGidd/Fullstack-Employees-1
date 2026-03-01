import pg from "pg";

const databaseClient = new pg.Client({
  connectionString: process.env.DATABASE_URL,
});

export default databaseClient;
