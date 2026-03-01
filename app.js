import express from "express";
import employeesRouter from "./api/employeeRoutes.js";

const app = express();

// Middleware to read JSON bodies
app.use(express.json());

// GET /
app.get("/", function (request, response) {
  response.send("Welcome to the Fullstack Employees API.");
});

// Employees routes
app.use("/employees", employeesRouter);

// Error-handling middleware (must be after routes)
app.use(function (error, request, response, next) {
  console.error(error);

  response.status(500).json({
    message: "Something went wrong on the server.",
  });
});

export default app;