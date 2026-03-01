import express from "express";
import {
  getEmployees,
  createEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} from "../db/queries/employees.js";

const employeesRouter = express.Router();

function isEmployeeBodyMissing(request) {
  return !request.body;
}

function getEmployeeBodyErrors(request) {
  const errors = [];

  const name = request.body?.name;
  const birthday = request.body?.birthday;
  const salary = request.body?.salary;

  if (!name) errors.push("name");
  if (!birthday) errors.push("birthday");
  if (salary === undefined) errors.push("salary");

  return errors;
}

// GET /employees
employeesRouter.get("/", async function (request, response, next) {
  try {
    const employees = await getEmployees();
    response.json(employees);
  } catch (error) {
    next(error);
  }
});

// POST /employees
employeesRouter.post("/", async function (request, response, next) {
  try {
    if (isEmployeeBodyMissing(request)) {
      return response.status(400).json({ message: "Request body is required." });
    }

    const missingFields = getEmployeeBodyErrors(request);
    if (missingFields.length > 0) {
      return response
        .status(400)
        .json({ message: "name, birthday, and salary are required." });
    }

    const newEmployee = await createEmployee({
      name: request.body.name,
      birthday: request.body.birthday,
      salary: request.body.salary,
    });

    response.status(201).json(newEmployee);
  } catch (error) {
    next(error);
  }
});

// GET /employees/:id
employeesRouter.get("/:id", async function (request, response, next) {
  try {
    const id = Number(request.params.id);
    const employee = await getEmployee(id);

    if (!employee) {
      return response.status(404).json({ message: "Employee not found." });
    }

    response.json(employee);
  } catch (error) {
    next(error);
  }
});

// DELETE /employees/:id
employeesRouter.delete("/:id", async function (request, response, next) {
  try {
    const id = Number(request.params.id);
    const deletedEmployee = await deleteEmployee(id);

    if (!deletedEmployee) {
      return response.status(404).json({ message: "Employee not found." });
    }

    response.sendStatus(204);
  } catch (error) {
    next(error);
  }
});

// PUT /employees/:id
employeesRouter.put("/:id", async function (request, response, next) {
  try {
    if (isEmployeeBodyMissing(request)) {
      return response.status(400).json({ message: "Request body is required." });
    }

    const missingFields = getEmployeeBodyErrors(request);
    if (missingFields.length > 0) {
      return response
        .status(400)
        .json({ message: "name, birthday, and salary are required." });
    }

    const id = Number(request.params.id);

    const updatedEmployee = await updateEmployee({
      id,
      name: request.body.name,
      birthday: request.body.birthday,
      salary: request.body.salary,
    });

    if (!updatedEmployee) {
      return response.status(404).json({ message: "Employee not found." });
    }

    response.status(200).json(updatedEmployee);
  } catch (error) {
    next(error);
  }
});

export default employeesRouter;