import express from "express";
import {
  createEmployeeController,
  deleteEmployeeCOntroller,
  readEmployeeController,
  singleEmployeeCOntroller,
  updateEmployeeController,
} from "../controller/employee.controller.js";

const router = express.Router();

router.post("/create", createEmployeeController);

router.get("/", readEmployeeController);

router.patch("/update/:employee_Id", updateEmployeeController);
router.get("/:employee_Id", singleEmployeeCOntroller);
router.delete("/delete/:employee_Id", deleteEmployeeCOntroller);

export default router;
